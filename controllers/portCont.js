import express from 'express';
const app = express();

export const home = (req, res) => {
    res.render('port/home', {
        layout: 'layouts/main'
    });
};

export const about = (req, res) => {

    const owner = {
        name: "Joshua Chidiebere David",
        role: "Software and AI Programmer",
        location: "Port Harcourt, Nigeria",
        photo: "C:\\Users\\Eberechi\\Desktop\\codes\\exp-port\\public\\media\\mee.png",

        availability: "Booking for October",

        bio: `I design and build interfaces for small teams who need their product to feel considered, not assembled. My work sits between design and code — I sketch, prototype, and ship the same thing, so nothing gets lost translating from one to the other.

Outside client work I write about layout systems and maintain a couple of open-source component libraries.`,

        stats: [
            { label: "Years practicing", value: "2" },
            { label: "Projects shipped", value: "02" },
            { label: "Happy Clients", value: "9" }
        ],

        skills: [
            {
                name: "Product & UI Design",
                level: 5,
                price: "150",
                unit: "/ project",
                note: "Full flow, from wireframe to hi-fi"
            },
            {
                name: "FrontEnd Training",
                level: 5,
                price: "15",
                unit: "/ month",
                note: "React, Tailwind, EJS, accessibility"
            },
            {
                name: "Full Software Coaching",
                level: 4,
                price: "45",
                unit: "/ month",
                note: "Tokens, components, documentation"
            },
            {
                name: "Full stack website",
                level: 3,
                price: "450",
                unit: "/ project",
                note: "Logo, type pairing, palette"
            },
            {
                name: "Consulting",
                level: 4,
                price: "15",
                unit: "/ hour",
                note: "Design review, audits, hiring help"
            }
        ],

        extras: [
            {
                title: "Response time",
                desc: "Replies within one business day"
            },
            {
                title: "Revisions",
                desc: "Two rounds included on every fixed-price project"
            },
            {
                title: "Tools",
                desc: "Figma, VS Code, Tailwind, Node, EJS"
            }
        ]
    };

    res.render('port/about', {
        owner,
        layout: 'layouts/main'
    });
};

export const services = async (req, res, uploads) => {
    res.render('port/services', {
        uploads: uploads
    });
};

export const admin = (req, res) => {
    res.render('port/admin', {
        layout: 'layouts/main'
    });
};
