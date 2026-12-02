import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { researchAreas } from "../data/researchAreas";

export default function ResearchExplorer({ onResearchPage = false }) {
    const { hash } = useLocation();
    const [selected, setSelected] = useState(0);
    const area = researchAreas[selected];
    const panelId = "research-map-detail";

    useEffect(() => {
        const index = researchAreas.findIndex((topic) => `#${topic.id}` === hash);
        if (onResearchPage && index !== -1) setSelected(index);
    }, [hash, onResearchPage]);

    return (
        <section className="research-explorer" aria-labelledby="research-map-title">
            <div className="section-heading-row">
                <div>
                    <p className="section-kicker">Connected ideas</p>
                    <h2 id="research-map-title">Explore research</h2>
                </div>
                <p className="map-hint">Four perspectives on intelligent robot teams.</p>
            </div>
            <div className="research-showcase">
                <figure className="research-showcase-visual">
                    <img key={area.id} src={area.image} alt={area.alt} width="1200" height="800" loading="lazy" />
                    <figcaption><span>Concept illustration</span>{area.caption}</figcaption>
                </figure>
                <div className="map-detail" id={panelId}>
                    <div aria-live="polite" aria-atomic="true">
                        <div className="map-detail-copy" key={area.id}>
                        <p className="section-kicker">0{selected + 1} / 04</p>
                        <h3>{area.title}</h3>
                        <p>{area.explanation}</p>
                        </div>
                    </div>
                    {onResearchPage ? (
                        <a className="button-primary" href={`#${area.id}`}>Explore this area <span aria-hidden="true">↓</span></a>
                    ) : (
                        <Link className="button-primary" to={`/research#${area.id}`}>Explore this area <span aria-hidden="true">→</span></Link>
                    )}
                </div>
                <div className="research-topic-switcher" role="group" aria-label="Research topics">
                    {researchAreas.map((topic, index) => (
                        <button key={topic.id} type="button"
                            aria-pressed={selected === index}
                            aria-controls={panelId}
                            onClick={() => setSelected(index)}>
                            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                            {topic.shortTitle}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
