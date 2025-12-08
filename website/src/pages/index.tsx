import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/chapters/ros2-nervous-system">
            Start Reading - 5min ⏱️
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Complete Course on Physical AI & Humanoid Robotics">
      <HomepageHeader />
      <main>
        <section className={styles.features}>
          <div className="container">
            <div className="row">
              <div className="col col--4">
                <div className="text--center padding-horiz--md">
                  <Heading as="h3">ROS 2 - Robotic Nervous System</Heading>
                  <p>Learn how ROS 2 serves as the communication backbone for humanoid robots.</p>
                  <Link to="/chapters/ros2-nervous-system" className="button button--primary">
                    Read Chapter
                  </Link>
                </div>
              </div>
              <div className="col col--4">
                <div className="text--center padding-horiz--md">
                  <Heading as="h3">Gazebo & Unity - Digital Twin</Heading>
                  <p>Understand how simulation environments create digital twins for robot development.</p>
                  <Link to="/chapters/gazebo-unity" className="button button--primary">
                    Read Chapter
                  </Link>
                </div>
              </div>
              <div className="col col--4">
                <div className="text--center padding-horiz--md">
                  <Heading as="h3">NVIDIA Isaac - AI Robot Brain</Heading>
                  <p>Explore how NVIDIA Isaac provides the AI capabilities for intelligent robots.</p>
                  <Link to="/chapters/nvidia-isaac" className="button button--primary">
                    Read Chapter
                  </Link>
                </div>
              </div>
            </div>
            <div className="row" style={{marginTop: '2rem'}}>
              <div className="col col--4 col--offset-4">
                <div className="text--center padding-horiz--md">
                  <Heading as="h3">Vision-Language-Action (VLA)</Heading>
                  <p>Discover how VLA models enable robots to perceive, understand, and act.</p>
                  <Link to="/chapters/vla" className="button button--primary">
                    Read Chapter
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
