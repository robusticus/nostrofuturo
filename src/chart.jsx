import { Component, createRef } from 'react';

import Slider from '@mui/material/Slider';
import { PlayArrow, SkipNext, SkipPrevious, Stop } from '@mui/icons-material';

import CanvasChart from './CanvasChart';
import FetchLib from './fetchLib';

class Chart extends Component {
    TIMER_INTERVAL = 1000;
    frameSize = 8;

    state = {
        currentFrame: 0,
        opening: true,
        isRunning: false,
        windowed: true,
        chartData: [],
    };

    interval = null;
    chartContainerRef = createRef();
    hasAutoStarted = false;
    observer = null;

    componentDidMount() {
        this.fetchChartData();
        this.observeVisibility();
    }

    componentDidUpdate() {
        if (
            !this.hasAutoStarted &&
            this.state.chartData.length > 0 &&
            this.state.hasChartBeenVisible
        ) {
            this.hasAutoStarted = true;
            this.startStop();
        }
    }

    componentWillUnmount() {
        this.stopTimer();
        if (this.observer) {
            this.observer.disconnect();
        }
    }

    fetchChartData = () => {
        const resultsURL = FetchLib.BlobURL('OutputResults.json');
        fetch(resultsURL)
            .then(response => response.json())
            .then(data => {
                if (!data.length) throw new Error();
                this.setState({ chartData: data });
            }).catch(() => {
                this.setState({ failed: true });
            });
    };

    observeVisibility = () => {
        const chartContainer = this.chartContainerRef.current;

        if (!chartContainer) {
            return;
        }

        if (!('IntersectionObserver' in window)) {
            this.setState({ hasChartBeenVisible: true });
            return;
        }

        this.observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                this.setState({ hasChartBeenVisible: true });
                this.observer.disconnect();
            }
        }, { threshold: 0.2 });

        this.observer.observe(chartContainer);
    };

    startTimer = () => {
        this.stopTimer();
        this.interval = window.setInterval(this.nextFrame, this.TIMER_INTERVAL);
    };

    stopTimer = () => {
        if (this.interval !== null) {
            window.clearInterval(this.interval);
            this.interval = null;
        }
    };

    startStop = () => {
        if (this.state.isRunning) {
            this.stopTimer();
            this.setState({ isRunning: false });
            return;
        }

        const { currentFrame, chartData } = this.state;
        const restart = currentFrame >= chartData.length - this.frameSize;
        const opening = restart || this.state.opening;
        this.setState({ isRunning: true, opening, currentFrame: restart ? 0 : currentFrame },
            opening ? undefined : this.startTimer);
    };

    finishOpening = () => {
        if (this.state.isRunning && this.state.opening) this.nextFrame();
    };

    nextFrame = () => {
        const { currentFrame, chartData } = this.state;
        if (currentFrame < chartData.length - this.frameSize) {
            this.setState({ currentFrame: currentFrame + 1, opening: false },
                this.state.opening && this.state.isRunning ? this.startTimer : undefined);
        } else {
            this.stopTimer();
            this.setState({ isRunning: false, opening: false });
        }
    };

    previousFrame = () => this.setState(({ currentFrame }) => ({
        currentFrame: Math.max(0, currentFrame - 1),
    }));

    sliderChange = (_event, currentFrame) => this.setState({ currentFrame, opening: false });

    render() {
        const { currentFrame, isRunning, chartData, windowed } = this.state;
        const last = Math.max(0, chartData.length - this.frameSize);
        const end = Math.min(chartData.length - 1, currentFrame + this.frameSize - 1);
        if (this.state.failed) return <p>Unable to load trading results. Please reload to retry.</p>;

        return (
            <section className="DashboardCardContainer tradingChart" ref={this.chartContainerRef}>
                <div className="ChartContainer">
                    <section className="ChartContainerInner">
                        <div className="tradeControls">
                            <select aria-label="Trade history" value={windowed ? "window" : "all"}
                                onChange={e => this.setState({ windowed: e.target.value === "window" })}>
                                <option value="all">Full history</option>
                                <option value="window">Last 8 trades</option>
                            </select>
                        </div>
                        {chartData.length > 0 && <CanvasChart data={chartData}
                            end={end}
                            opening={this.state.opening}
                            onOpened={this.finishOpening}
                            windowSize={windowed ? this.frameSize : 0}
                            playing={isRunning} duration={this.TIMER_INTERVAL} />}
                    </section>

                    <section className="ChartButtonBar">
                        <Slider
                            onChange={this.sliderChange}
                            track={false}
                            value={currentFrame}
                            aria-label="Trade dates" disabled={isRunning || !last}
                            marks
                            min={0}
                            max={last || 1}
                        />
                    </section>
                    <section className="ChartButtonBar">
                        <button onClick={this.previousFrame} disabled={isRunning || currentFrame === 0} title="Previous">
                            <SkipPrevious />
                        </button>
                        <button disabled={!last} onClick={this.startStop} title={isRunning ? 'Stop' : 'Play'}>
                            {!isRunning && <PlayArrow />}
                            {isRunning && <Stop />}
                        </button>
                        <button onClick={this.nextFrame} disabled={isRunning || currentFrame === last} title="Next">
                            <SkipNext />
                        </button>
                    </section>
                </div>
            </section>
        );
    }
}

export default Chart;
