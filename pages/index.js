import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>"I’m Joshua Parungao, a 24-year-old IT student who enjoys photography, graphic design, and editing. I love listening to worship and acoustic music, and my favorite food is adobo and pasta. In five years, I see myself as a professional in IT and design, managing creative projects while continuing my passion for photography and personal growth."</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}