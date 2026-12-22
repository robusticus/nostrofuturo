import ProjectRow from './ProjectRow';
import './index.css';

import Grid from '@mui/material/Grid';
import { GitHub, Mail, LinkedIn, SportsFootballOutlined, TheatersOutlined } from '@mui/icons-material'

import Synopsis from './synopsis';
import DashboardCards from './dashboardCards';
import Chart from './chart';

export default function PathCast() {
    return (
        <div className="Container">
            <Grid container spacing={0}>
                <Grid size={12}>
                    <Synopsis/>
                </Grid>
                <Grid size={12}>
                    <section className="Dashboard Stocks" id="Securities">
                        <div className="DashboardHeader">
                            <h2>
                                Automated Algorithmic Stock Trading
                            </h2>
                            <h3>
                                2008-Present Simulation based on S&P 500 as price analysis, with 2x leveraged Tech Long 
                                and 2x leveraged S&P 500 Short 
                            </h3>
                        </div>
                        <div className="DashboardInner">
                            <Grid container spacing={0} justifyContent={"center"} width={"90%"} maxWidth={"1100px"}>
                                <Grid item size={{ xs: 12, sm: 12, md: 4}}>
                                    <DashboardCards/>
                                </Grid>
                                <Grid item size={{ xs: 12, sm: 12, md: 8 }}>
                                    <Chart/>
                                </Grid>
                            </Grid>
                        </div>
                    </section>
                </Grid>
                <Grid size={12}>
                    <section className="Dashboard Sports" id="Sports">
                        <div className="DashboardHeader">
                            <h2>
                                Future and In-Progress Projects
                            </h2>
                        </div>
                        <div className="predictiveList">
                            <ProjectRow icon={SportsFootballOutlined} title="Professional Sports Predictions">
                                <p>Using large data sets of every individual play and player for every game, tactical analysis combined with historical wager odds data.</p>
                            </ProjectRow>
                            <ProjectRow icon={TheatersOutlined} title="Media Futures Market" id="Media">
                                <p>NFT markets for individual works: music, film and literature. Enabling artists and investors to monetize popularity and growth.</p>
                            </ProjectRow>
                        </div>
                    </section>
                </Grid>
                <Grid size={12}>
                    <section className="Dashboard Consulting" id="Contact">
                        <div className="DashboardHeader">
                            <h2>
                                Contact
                            </h2>
                        </div>
                        <div className="predictiveList">
                            <ProjectRow icon={Mail} title="Predictive AI Methodology and Consulting">
                                <p>
                                            If you are interested in learning more about our open source Predictive AI methodology and/or
                                            what we can do for your project on a consulting basis, please feel free to reach out.</p>
                                            <div className="ContactBar">
                                                <a className="ContactLink" href="mailto:wtd.dev@gmail.com" 
                                                    title="wtd.dev@gmail.com" target="_blank" rel="noreferrer">
                                                    <Mail className="IconPadding" alt="wtd.dev@gmail.com"/>
                                                </a>
                                                <a className="ContactLink" href="https://www.linkedin.com/company/pathcastai-com" 
                                                    title="PathCast AI LinkedIn" target="_blank" rel="noreferrer">
                                                    <LinkedIn className="IconPadding"/>
                                                </a>
                                                <a className="ContactLink" href="https://github.com/robusticus"
                                                    aria-label="GitHub profile" title="GitHub profile" target="_blank" rel="noreferrer">
                                                    <GitHub className="IconPadding"/>
                                                </a>
                                            </div>
                            </ProjectRow>
                        </div>
                    </section>
                </Grid>                
            </Grid>
        </div>
    );
}


