import { Navigation } from "../components/Navigation";
import { Hero } from "../components/Hero";
import { Features } from "../components/Features";
import { Dashboard } from "../components/Dashboard";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>Pinecone Mentorship Platform - Pineder</title>
        <meta
          name="description"
          content="Find your zone, sharpen your tone — with mentors that help you blossom like a pinecone."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-background">
        <Navigation />
        <Hero />
        <Features />
        <Dashboard />
      </div>
    </>
  );
}
