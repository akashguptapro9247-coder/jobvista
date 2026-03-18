import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

import User from './models/User';
import Job from './models/Job';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'jobvista';

const seedData = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI, { dbName: DB_NAME });
    console.log('Connected!');

    await User.deleteMany({});
    await Job.deleteMany({});

    const employer = new User({
      name: 'Vercel Inc.',
      email: 'hiring@vercel.com',
      password: 'password123',
      role: 'employer'
    });
    await employer.save();

    const jobs = [
      {
        title: 'Lead Frontend Engineer',
        company: 'Vercel',
        location: 'Remote, SF',
        salary: '$180k - $240k',
        type: 'Full-time',
        category: 'Engineering',
        level: 'Lead',
        logo: 'https://vercel.com/favicon.ico',
        description: 'Join the team building the future of the web. Work on Next.js and open-source tooling.',
        responsibilities: [
          'Architect resilient and performant frontend systems',
          'Optimize user-facing features for performance and accessibility',
          'Mentor other engineers and drive technical direction',
          'Collaborate across teams to build world-class DX'
        ],
        requirements: [
          '8+ years of frontend experience',
          'Mastery of React, Next.js, and TypeScript',
          'Deep understanding of web performance and browser internals',
          'Strong communication skills and open-source contribution history'
        ],
        benefits: ['Top-tier healthcare', 'Remote-first culture', 'Generous equity', 'Unlimited PTO'],
        aboutCompany: 'Vercel is the development platform for frontend teams, providing the tools that make developers work better and faster.',
        employer: employer._id
      },
      {
        title: 'Senior Product Designer',
        company: 'Linear',
        location: 'Remote, Europe',
        salary: '$140k - $190k',
        type: 'Full-time',
        category: 'Design',
        level: 'Senior',
        logo: 'https://linear.app/favicon.ico',
        description: 'Focus on precision and craft to build the tools high-performance teams use every day.',
        responsibilities: [
          'Design intuitive and beautiful workflows for product teams',
          'Maintain and evolve our design system',
          'Champion user centricity and pixel-perfect implementation'
        ],
        requirements: [
          '5+ years of software product design experience',
          'Portfolio showing high-quality, craft-focused UI/UX',
          'Experience with design systems and Figma'
        ],
        benefits: ['Remote workspace budget', 'Equity', 'Health benefits', 'Annual retreats'],
        aboutCompany: 'Linear is a better way to build products. It helps teams streamline their workflows and build better products faster.',
        employer: employer._id
      },
      {
        title: 'Backend Platform Engineer',
        company: 'Discord',
        location: 'Hybrid, SF',
        salary: '$170k - $220k',
        type: 'Full-time',
        category: 'Engineering',
        level: 'Senior',
        logo: 'https://discord.com/favicon.ico',
        description: 'Build systems that power millions of real-time interactions every second.',
        responsibilities: [
          'Scale real-time infrastructure using Rust and Elixir',
          'Optimize low-latency distributed systems',
          'Build tools and APIs internal teams depend on'
        ],
        requirements: [
          'Strong background in distributed systems',
          'Experience with Rust, Elixir, or Golang',
          'Passion for building high-scale communication tools'
        ],
        benefits: ['401k matching', 'Commuter benefits', 'Generous food stipends'],
        aboutCompany: 'Discord is where people hang out with friends and communities.',
        employer: employer._id
      },
      {
        title: 'Developer Advocate',
        company: 'Stripe',
        location: 'Remote, US',
        salary: '$150k - $210k',
        type: 'Full-time',
        category: 'Engineering',
        level: 'Mid',
        logo: 'https://stripe.com/favicon.ico',
        description: 'Help developers around the world integrate Stripe smoothly and effectively.',
        responsibilities: [
          'Create high-quality tutorials, guides, and example apps',
          'Engage with the developer community through events and forums',
          'Bring developer feedback directly to the product team'
        ],
        requirements: [
          'Broad experience with multiple programming languages',
          'Excellent writing and presentation skills',
          'Background in building and shipping software products'
        ],
        benefits: ['Extensive professional development', 'Global work from anywhere policy'],
        aboutCompany: 'Stripe provides financial infrastructure for the internet.',
        employer: employer._id
      },
      {
        title: 'Junior UI Engineer',
        company: 'Notion',
        location: 'San Francisco, CA',
        salary: '$95k - $130k',
        type: 'Full-time',
        category: 'Engineering',
        level: 'Entry',
        logo: 'https://notion.so/favicon.ico',
        description: 'Start your career at a company valuing craft and collaborative thinking.',
        responsibilities: [
          'Implement UI components from Figma specs',
          'Fix bugs and improve accessibility in the main app',
          'Learn from world-class designers and engineers'
        ],
        requirements: [
          '0-2 years of experience',
          'Strong foundation in JavaScript and CSS',
          'Attention to detail and passion for great products'
        ],
        benefits: ['Mentorship programs', 'Relocation assistance', 'Office lunch'],
        aboutCompany: 'Notion is the connected workspace where better, faster work happens.',
        employer: employer._id
      },
      {
        title: 'Privacy & Security Engineer',
        company: 'Apple',
        location: 'Cupertino, CA',
        salary: '$200k - $270k',
        type: 'Full-time',
        category: 'Engineering',
        level: 'Senior',
        logo: 'https://apple.com/favicon.ico',
        description: 'Think differently about user privacy and build the protocols that protect millions.',
        responsibilities: [
          'Implement security-critical code in OS kernels',
          'Analyze and mitigate complex security threats',
          'Innovate in cryptographic protocols'
        ],
        requirements: [
          'Expert-level systems programming (C/C++, Rust)',
          'Deep knowledge of security best practices',
          'Background in cryptography or OS security'
        ],
        benefits: ['Employee stock purchase plan', 'Fitness center on-campus'],
        aboutCompany: 'Apple designs the best personal computers in the world.',
        employer: employer._id
      },
      {
        title: 'Community Manager',
        company: 'GitHub',
        location: 'Global Remote',
        salary: '$110k - $150k',
        type: 'Contract',
        category: 'Design',
        level: 'Mid',
        logo: 'https://github.com/favicon.ico',
        description: 'Grow and nurture the world’s largest developer community.',
        responsibilities: [
          'Monitor and moderate community discussions',
          'Organize online meetups and contributor programs',
          'Liaise between developers and the GitHub product team'
        ],
        requirements: [
          'Experience managing large online developer communities',
          'Strong empathetic communication skills',
          'Moderate technical understanding of Git and GitHub'
        ],
        benefits: ['Fireside chats with industry leaders', 'Home office stipend'],
        aboutCompany: 'GitHub is the complete developer platform.',
        employer: employer._id
      }
    ];

    await Job.insertMany(jobs);

    console.log('✅ 7 Professional Jobs Added Successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
};

seedData();
