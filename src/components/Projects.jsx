
import React from "react";
import vpn from '../assets/vpn.png';
import copeople from '../assets/copeople.png';
import riseAvenue from '../assets/rise-avenue.png';
import shubhSpin from '../assets/shubh-spin.png';
import Footer from './Footer';

const ProjectCard = ({
    image,
    title,
    description,
    git,
    website,
    technologies
}) => {
    return (
        <div className="w-full max-w-sm bg-gray-900 border border-neutral-100 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 overflow-hidden">

            <img
                className="w-full h-60 object-cover rounded-t-lg"
                src={image}
                alt={title}
            />

            <div className="p-4 sm:p-6">
                <h5 className="text-2xl sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-pink-500">
                    {title}
                </h5>

                <p className="font-normal text-sm sm:text-base md:text-lg text-gray-300 mt-2">
                    {description}
                </p>
            </div>

            <div className="m-2 sm:m-4 lg:m-6 flex justify-between items-center gap-3">
                <div className="flex flex-wrap gap-2 pl-2">
                    {technologies.map((tag, index) => (
                        <p
                            key={`${index}-${tag}`}
                            className="text-[14px] text-blue-500"
                        >
                            #{tag}
                        </p>
                    ))}
                </div>

                {(website || git) && (
                    <a
                        href={website || git}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 text-red-300 border border-gray-200 rounded-lg shadow p-1 sm:p-2 lg:p-3 hover:text-green-500 duration-300"
                    >
                        {website ? 'Website' : 'GitHub'}
                    </a>
                )}
            </div>
        </div>
    );
};

const Projects = () => {
    return (
        <div className="bg-black">
            <div className="flex flex-wrap gap-7 justify-center items-stretch m-4 sm:m-8 lg:m-12 p-2 sm:p-6 lg:p-12">

                {project.map((item, index) => (
                    <ProjectCard
                        key={index}
                        image={item.image}
                        title={item.title}
                        description={item.description}
                        git={item.git}
                        website={item.website}
                        technologies={item.technologies}
                    />
                ))}

            </div>

            <Footer />
        </div>
    );
};

export const project = [
    {
        title: 'Adventure Works Cycle',
        description: 'Adventure Works is a fictional company often used in SQL and data analysis exercises. It operates in the cycling industry, offering a variety of products related to bicycles, accessories, and parts. The Adventure Works Cycle dataset is commonly used to practice data analysis, including SQL queries, reporting, and business intelligence tasks.',
        image: "https://user-images.githubusercontent.com/114532273/226063947-384786c8-7def-41b4-be16-952a0b7d02c6.png",
        git: 'https://github.com/Santu0618/Data-Analyst/blob/main/Adventure%20Works%20Cycle%20ppt-%20Group%204.pptx',
        technologies: ['MS Excel', 'Tableau', 'Power BI', 'SQL', 'PPT']
    },
    {
        title: 'Health Care Analysis',
        description: 'Healthcare analysis involves using data to evaluate, improve, and optimize various aspects of healthcare systems, patient care, operations, and outcomes. The goal is to provide actionable insights that can enhance decision-making, improve patient care, and streamline operations. Healthcare data analysis often covers a variety of data sources, such as patient records, clinical data, operational data, and financial data.',
        image: "https://blog.decos.com/hubfs/Hero%20blog%20data%20analytics.png#keepProtocol",
        git: "https://github.com/Santu0618/Data-Analyst/blob/main/Health%20Care%20Analysis(Power%20BI)-Group-1.pbix",
        technologies: ['MS Excel', 'Tableau', 'Power BI', 'SQL', 'PPT']
    },
    {
        title: 'Rise Avenue Apartment Management',
        description: 'A complete apartment management platform designed to simplify residential operations. It includes resident and admin dashboards, monthly maintenance billing, payment tracking, water tanker expense sharing, maintenance credits, away-period adjustments, subscription management, and Excel reports.',
        image: riseAvenue,
        website: 'https://rise-avenue-apartment.vercel.app/',
        technologies: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS']
    },
    {
        title: 'Shubh Spin - Lucky Draw Platform',
        description: 'A digital lucky draw platform developed for Pratik Traders. Customers can register their purchase details, receive unique tokens, and participate in lucky draws. The platform includes customer registration, token management, and draw categories.',
        image: shubhSpin,
        website: 'https://shubh-spin.vercel.app',
        technologies: ['React', 'Vite', 'Supabase', 'JavaScript']
    }
];

export default Projects;
