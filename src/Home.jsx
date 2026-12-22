import ProjectRow from './ProjectRow';
import { predictiveUrl, projectLinks } from './projectLinks';
import { MemoryOutlined, TerrainOutlined, ElectricBoltOutlined, PublicOutlined, ShowChart } from '@mui/icons-material';
import './home.css';

const projects = [
    { name: 'Predictive AI', field: 'Automated Trading', Icon: ShowChart, description: 'Using historical data to maximize trading strategies within financial, sports and art markets.' },
    { name: 'ModelDrive', field: 'Local AI inference', Icon: MemoryOutlined, description: 'Off grid, private, unlimited, frontier level local Gen AI inference at up to 30x less cost.' },
    { name: 'GruntBotz', field: 'Automated homesteading', Icon: TerrainOutlined, description: 'Automated home building and homestead establishment with robotics.' },
    { name: 'nanoMoto', field: 'Nanomaterial electric propulsion', Icon: ElectricBoltOutlined, description: 'Nanomaterial propulsion up to 10x more efficient.' },
    { name: 'RuneLore', field: 'Online living virtual worlds', Icon: PublicOutlined, description: 'Shared digital worlds that evolve alongside the people who inhabit them.' },
];

export default function Home() {
    return (
        <main className="portfolio">
            <div className="portfolioIntro">
                <p>A technology conglomerate startup bringing a diverse mix of AI/ML, software and hardware projects under one roof.</p>
                <p>Automated trading. Intelligence on local hardware. Machines that build homes. NanoMaterial power. Virtual worlds that keep evolving.</p>
                <p>And other profitable, progresssive endeavors the future may yet present.</p>
            </div>
            <section className="projectList" aria-label="Our projects">
                {projects.map(({ name, field, Icon, description }) => (
                    <ProjectRow key={name} icon={Icon} field={field} title={<a href={projectLinks[name] || predictiveUrl}>{name} ↗</a>}>
                        <p>{description}</p>
                    </ProjectRow>
                ))}
            </section>
        </main>
    );
}

