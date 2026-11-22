import Image from "next/image";

type Marketplace = {
  name: string;
  logo: { src: string; width: number; height: number };
  wordmarkColor: string;
  href?: string;
};

const marketplaces: Marketplace[] = [
  {
    name: "Amazon",
    logo: { src: "/brands/amazon.svg", width: 603, height: 182 },
    wordmarkColor: "#232f3e",
  },
  {
    name: "Flipkart",
    logo: { src: "/brands/flipkart.svg", width: 2683, height: 707 },
    wordmarkColor: "#2874f0",
  },
  {
    name: "Meesho",
    logo: { src: "/brands/Meesho.png", width: 540, height: 124 },
    wordmarkColor: "#570be8",
  },
  {
    name: "Snapdeal",
    logo: { src: "/brands/snapdeal.png", width: 852, height: 174 },
    wordmarkColor: "#e40046",
  },
  {
    name: "JioMart",
    logo: { src: "/brands/Jiomart.png", width: 513, height: 168 },
    wordmarkColor: "#df1f25",
  },
];

export function AvailableOn() {
  return (
    <section aria-labelledby="available-on-title" className="available-on" id="available-on">
      <div className="home-section-inner">
        <header className="section-heading">
          <p className="section-eyebrow">Find us online</p>
          <h2 className="section-title" id="available-on-title">We are available where you shop</h2>
          <p className="section-description">Order Dr Cleanx products on the marketplaces you already trust.</p>
        </header>

        <ul aria-label="Marketplaces selling Dr Cleanx" className="marketplace-grid">
          {marketplaces.map((marketplace) => (
            <li className="marketplace-card" key={marketplace.name} title={`Shop Dr Cleanx on ${marketplace.name}`}>
              <Image
                alt={`${marketplace.name} logo`}
                className="marketplace-logo"
                height={marketplace.logo.height}
                priority
                src={marketplace.logo.src}
                unoptimized
                width={marketplace.logo.width}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
