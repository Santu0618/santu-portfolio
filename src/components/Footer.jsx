
import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { AiFillLinkedin } from 'react-icons/ai';
import { FiMail } from 'react-icons/fi';

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="portfolio-footer" style={{ cursor: 'default' }}>
            <p className="footer-copyright">
                © {year} Santhosh Kavala. All rights reserved.
            </p>

            <div className="footer-socials">

                <a
                    href="mailto:kavalasanthosh00@gmail.com"
                    aria-label="Email"
                >
                    <FiMail />
                </a>

                <a
                    href="https://www.linkedin.com/in/kavala-sai-shyam-santhosh-7674872b0/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                >
                    <AiFillLinkedin />
                </a>

                <a
                    href="https://github.com/Santu0618/Data-Analyst.git"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                >
                    <FaGithub />
                </a>

            </div>
        </footer>
    );
};

export default Footer;
