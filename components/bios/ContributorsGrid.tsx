import Bio from "@/components/bios/Bio";

// First person is featured at the top; everyone else goes in 2 columns
const PEOPLE = [
  {
    src: "/bios/KaitlynBio.jpg",
    name: "Kaitlyn",
    role: "Co-Founder, Co-Editor",
    bio: [
      "Kaitlyn MacNeill got the idea to start her own magazine after facing a lack of job opportunities and spaces for arts and culture stories in Halifax. Along with her fellow King’s Bachelor of Journalism graduate, Chloe Hannan, Kaitlyn was able to transform HALII Magazine from an idea in her notebook to a publication with contributions from across the globe.",
      "While publishing monthly issues of HALII Magazine, Kaitlyn earned a Master of Journalism degree from the University of King’s College. Outside of HALII, Kaitlyn has published writing, photography, and videography in The Chronicle Herald, RANGE Magazine, Pulp Magazine and The Signal. Her 2024 short documentary, “Slingin’ Mud” received a Best Student Film at the International Motor Film Awards.",
      "When she’s not being a sales baddie by day and a HALII editor by night, Kaitlyn can be found watching Vanderpump Rules, hanging out with friends, making pasta, or fueling her shopping addiction. Guaranteed it’s one of those four options.",
    ],
  },
  {
    src: "/bios/CallyBio.jpg",
    name: "Cally Moore",
    role: "Co-Editor",
    bio: [
      "Cally joined Team HALII as a co-editor and contributing writer for our July 2025 issue and has been making herself cozy ever since. As a journalism dropout with a particular love for graphic design, storytelling, and all things creative, Cal enjoys bringing magazine pages to life, contributing stories about the people and performances that catch her attention, and exploring her newfound interest in concert photography. Outside of HALII, you can find her knitting, reading, teaching, or somehow managing to do all three at once. As a firm believer in having too many creative outlets and never quite enough time to pursue them all, Cally is always looking for something new to make, learn, or get a little too invested in.",
    ],
  },
  {
    src: "/bios/GokceBio.jpg",
    name: "Gökçe On",
    role: "Monthly Horoscope Columnist",
    bio: [
      "Gökçe graduated from Dalhousie University with a double major in Psychology and Cinema &  Media Studies and decided she wanted more time as a student, following that up with a Master of  Journalism at the University of King’s College, Halifax. Originally from İzmir, Türkiye, Gökçe  is a multimedia journalist based in Toronto/Tkaranto. Being unbelievably curious, she is always  eager to learn more. Gökçe is currently freelancing for a variety of publications — including  HALII (duh) —, writing cultural critiques and producing a video interview series called Labour  of Love, talking to actors, filmmakers, and other creatives. ",
    ],
  },
  {
    src: "/bios/JamilaBio.jpg",
    name: "Jamila",
    role: "",
    bio: [
      "Jamila is a creative with a love for fashion, design, and all things artistic. Outside of writing, she enjoys baking, modelling, exploring design, and taking on new projects that allow her to experiment and express her creativity. Always looking for something new to try, she is passionate about discovering different forms of creative expression and connecting with the people and ideas that inspire them.",
    ],
  },
  {
    src: "/bios/GiorgosBio.jpg",
    name: "Giorgos",
    role: "Monthly Poetry Columnist",
    bio: [
      "Giorgos Bakollas chose the path of art at an early age. He’s worked professionally as a writer, among other roles, in the fields of cinema and theatre. He has also published a novel, a collection of short stories, and a volume of plays. His poetry has been published in literary magazines around the world. Giorgos has a particular passion for creating images, an artistic pursuit that has become a substitute for his love of painting.He currently lives in Berlin.",
    ],
  },
  {
    src: "/bios/MeganBio.jpg",
    name: "Meg Rutherford",
    role: "Monthly Columnist, “Something to Cry About",
    bio: [
      "Meg is a full time student, parent, and co manager of Our Place Coffeehouse. She is passionate about her people, her cats, social justice, live music, and learning. Something to Cry About is her love letter to life. She explores the power of connection, celebration & grief, and all things human with a little laugh (and a couple of tears).",
    ],
  },
  {
    src: "/bios/StefaniaBio.jpg",
    name: "Stefania Floria",
    role: "Monthly Columnist, “Foreign Affairs”",
    bio: [
      "Between five languages, radio scripts and theatre tickets, Stefania Floria is always on the lookout for new stories to read, hear or bring to life. She is currently completing her degree in Languages and Literature for Intercultural Communication at Roma Tre University and contributes to Halii Magazine, where she curates Foreign Affairs, a column exploring those words that exist in one language but have no exact equivalent in English.",
      "A regular theatre-goer and film enthusiast, she has a soft spot for romantic comedies and likes to believe every story has its happy ending. She also enjoys fashion, art and ballet, which recently inspired her to swap the audience for the barre and start taking classical ballet classes. She also works on radio drama projects, taking part in the adaptation of Shakespearean plays and novels by other authors, both behind the scenes and as the voice of their characters. Curious and energetic, she loves trying new things and finding inspiration in the world around her. After all, between an untranslatable word and a happily-ever-after, there is still a whole world to explore.",
    ],
  },
];

export default function ContributorsGrid() {
  const [lead, ...rest] = PEOPLE;

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">
      {/* Featured — full width row */}
      <Bio
        src={lead.src}
        name={lead.name}
        role={lead.role || undefined}
        paragraphs={lead.bio}
      />

      {/* Everyone else — 1 column on mobile, 2 on desktop */}
      <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-16 md:gap-y-24 items-start">
        {rest.map((p) => (
          <Bio
            key={p.name}
            src={p.src}
            name={p.name}
            role={p.role || undefined}
            paragraphs={p.bio}
          />
        ))}
      </div>
    </div>
  );
}
