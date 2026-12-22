import { useLayoutEffect, useRef } from 'react';
import './chart.css';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const tradeAmount = value => money.format(value * 1000);
const ticks = new Intl.NumberFormat('en-US');

// Choose a scale once per trade, including the outgoing point while it scrolls away.
function tradeScale(data, start, end) {
    const values = data.slice(start, end + 1).map(trade => trade.y);
    const min = Math.min(0, ...values);
    const max = Math.max(0, ...values);
    const target = (max - min || 1) / 5;
    const unit = 10 ** Math.floor(Math.log10(target));
    const step = [1, 2, 2.5, 5, 10].find(n => n * unit >= target) * unit;
    const first = Math.floor(min / step);
    const last = Math.ceil(max / step);
    return Array.from({ length: last - first + 1 }, (_, i) => (first + i) * step);
}

// Horizontal tangents at reversals keep peaks and troughs at the recorded trades.
function tradeSlope(data, i) {
    const k = Math.floor(i);
    if (i !== k) return data[k + 1].y - data[k].y;
    if (!k || k === data.length - 1) return 0;
    const before = data[k].y - data[k - 1].y;
    const after = data[k + 1].y - data[k].y;
    return before * after > 0 ? 2 * before * after / (before + after) : 0;
}

function draw(canvas, data, position, windowSize, levels, pointer, tooltip, axisEnd) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const ratio = window.devicePixelRatio || 1;
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (position === 0 && axisEnd > 0) {
        tooltip.hidden = true;
        return;
    }

    const start = windowSize ? Math.max(0, position - windowSize + 1) : 0;
    const value = i => {
        const a = data[Math.floor(i)].y;
        return a + (data[Math.ceil(i)].y - a) * (i % 1);
    };
    const points = [start];
    for (let i = Math.floor(start) + 1; i < position; i++) points.push(i);
    points.push(position);
    const low = levels[0], high = levels.at(-1);
    ctx.font = '11px system-ui';
    const label = v => '$' + ticks.format(v);
    const left = 42 + ctx.measureText('$000,000').width;
    const right = w - 32, bottom = h - 36;
    const x = i => left + (right - left) * (i - start) / (axisEnd - start || 1);
    const y = v => bottom - (bottom - 78) * (v - low) / (high - low || 1);
    const last = value(position);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#162838';
    ctx.font = '600 24px system-ui';
    ctx.fillText(tradeAmount(last), 16, 37, w - 122);
    ctx.textAlign = 'right';
    ctx.font = '14px system-ui';
    ctx.fillStyle = '#5070dd';
    ctx.fillText(data[Math.ceil(position)].x, w - 20, 35);
    ctx.font = '11px system-ui';
    ctx.save();
    ctx.translate(17, (78 + bottom) / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#5c6678';
    ctx.font = '12px system-ui';
    ctx.fillText('Millions (x 1000)', 0, 0);
    ctx.restore();
    for (const v of levels) {
        ctx.fillStyle = '#5c6678';
        ctx.fillText(label(v), left - 10, y(v) + 4);
        ctx.fillStyle = '#e1e6ef';
        ctx.fillRect(left, y(v), right - left, 1);
    }
    ctx.fillStyle = '#5c6678';
    ctx.textAlign = 'center';
    // Keep each date attached to its trade as the timeline moves.
    let stride = 1;
    while (stride < data.length && (right - left) * stride < 72 * (axisEnd - start)) stride *= 2;
    for (let i = Math.ceil(start / stride) * stride; i <= position; i += stride) {
        ctx.fillText(data[i].x, x(i), bottom + 22);
    }
    const line = new Path2D();
    line.moveTo(x(start), y(value(start)));
    for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i];
        const handle = (b - a) * 0.2;
        line.bezierCurveTo(
            x(a + handle), y(value(a) + handle * tradeSlope(data, a)),
            x(b - handle), y(value(b) - handle * tradeSlope(data, b)),
            x(b), y(value(b))
        );
    }
    const area = new Path2D(line);
    area.lineTo(x(position), bottom);
    area.lineTo(left, bottom);
    ctx.fillStyle = 'rgba(255, 158, 68, 0.7)';
    ctx.fill(area);
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#5070dd';
    ctx.stroke(line);
    ctx.beginPath();
    ctx.arc(x(position), y(last), 5, 0, Math.PI * 2);
    ctx.fillStyle = '#5070dd';
    ctx.fill();

    if (!pointer || pointer.y < 56 || pointer.y > bottom + 10 ||
        pointer.x < left - 10 || pointer.x > x(position) + 10) {
        tooltip.hidden = true;
        return;
    }
    // Snap to recorded trades, excluding interpolated endpoints during playback.
    const nearest = Math.round(start + (pointer.x - left) * (axisEnd - start) / (right - left));
    const index = Math.max(Math.ceil(start), Math.min(Math.floor(position), nearest));
    const trade = data[index];
    const px = x(index), py = y(trade.y);
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fillStyle = 'white';
    ctx.fill();
    ctx.stroke();
    tooltip.textContent = trade.x + ' · ' + tradeAmount(trade.y);
    tooltip.hidden = false;
    tooltip.style.left = Math.max(6, Math.min(w - tooltip.offsetWidth - 6, px - tooltip.offsetWidth / 2)) + 'px';
    tooltip.style.top = (py < 110 ? py + 12 : py - tooltip.offsetHeight - 12) + 'px';
}

export default function CanvasChart({ data, end, windowSize, playing, duration, opening, onOpened }) {
    const ref = useRef(null);
    const tooltip = useRef(null);
    const pointer = useRef(null);
    const previous = useRef(end);
    const openingProgress = useRef(0);
    useLayoutEffect(() => {
        const canvas = ref.current;
        const from = previous.current;
        previous.current = end;
        if (!opening) openingProgress.current = 0;
        const initial = openingProgress.current;
        const animate = playing && (opening || end === from + 1);
        const start = performance.now();
        let frame, position = end;
        const first = windowSize ? Math.max(0, end - windowSize + 1) : 0;
        const levels = tradeScale(data, animate && first ? first - 1 : first, end);
        // Keep the initial eight trades on a fixed axis until the line reaches the right edge.
        const paint = () => draw(canvas, data, position, windowSize, levels, pointer.current,
            tooltip.current, opening ? end : position);
        function hover(event) {
            pointer.current = event.type === 'pointerleave' ? null : { x: event.offsetX, y: event.offsetY };
            paint();
        }
        canvas.addEventListener('pointermove', hover);
        canvas.addEventListener('pointerleave', hover);
        function tick() {
            const elapsed = performance.now() - start;
            if (opening) {
                if (playing) openingProgress.current = Math.min(1, initial + elapsed / (2 * duration));
                position = end * openingProgress.current;
            } else {
                position = animate ? Math.min(end, from + elapsed / duration) : end;
            }
            paint();
            if (!animate) return;
            if (position < end) frame = requestAnimationFrame(tick);
            else if (opening) onOpened();
        }
        tick();
        const observer = new ResizeObserver(paint);
        observer.observe(canvas);
        return () => {
            canvas.removeEventListener('pointermove', hover);
            canvas.removeEventListener('pointerleave', hover);
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [data, end, windowSize, playing, duration, opening, onOpened]);
    return <div className="tradePlot">
        <canvas ref={ref} role="img" aria-label={data[end].x + ' ' + tradeAmount(data[end].y)} />
        <span role="tooltip" hidden ref={tooltip} />
    </div>;
}
