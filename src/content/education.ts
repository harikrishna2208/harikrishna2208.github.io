import type { Award, Education } from "./types";

export const education: Education = {
    degree: "B.E. in Computer Science",
    institution: "Vemana Institute of Technology",
    period: "08/2017 – 08/2021",
    location: "Bengaluru, India",
    score: "75%",
};

export const awards: Award[] = [
    {
        title: "Certificate of Appreciation",
        issuer: "Algebrik AI",
        reason: "For continuous improvement and ownership, benefiting the team.",
    },
    {
        title: "Certificate of Appreciation",
        issuer: "InCred Financial Services",
        reason: "For proactive work ethic and dedication to excellence.",
    },
];
