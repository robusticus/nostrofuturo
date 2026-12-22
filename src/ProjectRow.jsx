export default function ProjectRow({ icon: Icon, title, field, id, children }) {
    return (
        <article className="projectRow" id={id}>
            <Icon aria-hidden="true" />
            <div className="projectRowBody">
                {field && <p className="projectField">{field}</p>}
                <h2>{title}</h2>
                {children}
            </div>
        </article>
    );
}
