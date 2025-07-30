const postData = [
  {
    title: "What It Really Means to Be a Hacker?",
    text: `When most people hear "hacker", they picture bad guys in dark rooms. But there’s a whole other kind — the ethical hacker.`,
  },
  {
    title: "Why Good Hackers Do What They Do?",
    text: `Good hackers aren't driven by bad intentions; they're just super curious! They want to fix things before bad guys can.`,
  },
  {
    title: "Smart Ways to Solve Digital Puzzles",
    text: `Ethical hackers use creativity and patience to uncover and fix vulnerabilities in clever ways.`,
  },
  {
    title: "The Friendly Hacker Club",
    text: `Many good hackers collaborate in communities to build safer tech and share tools and lessons.`,
  },
  {
    title: "They Build Things Too",
    text: `Ethical hackers also build safer systems by understanding weaknesses, not just breaking things.`,
  },
  {
    title: "The Rules They Follow",
    text: `Ethical hackers follow strict rules: permission, legality, and privacy.`,
    extra: (
      <ul className="list-disc ml-6 mt-2 text-sm text-gray-600">
        <li>
          <strong>Permission:</strong> Must have authorization.
        </li>
        <li>
          <strong>Legal Boundaries:</strong> Operate within the law.
        </li>
        <li>
          <strong>Privacy:</strong> Respect confidentiality.
        </li>
      </ul>
    ),
  },
];

export default postData;
