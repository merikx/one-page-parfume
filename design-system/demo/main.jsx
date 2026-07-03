import * as React from "react";
import { createRoot } from "react-dom/client";
import {
  Button, Chip, Tag, Eyebrow, Title, Stat, Field, ProductCard, ThemeToggle, LangSwitch
} from "../dist/index.js";

function Gallery() {
  const [theme, setTheme] = React.useState("dark");
  const [filter, setFilter] = React.useState("woody");
  const [lang, setLang] = React.useState("uk");
  React.useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  return (
    <div style={{maxWidth: 1100, margin: "0 auto", padding: 32, display:"grid", gap: 28}}>
      <div style={{display:"flex", alignItems:"center", gap:16, justifyContent:"space-between"}}>
        <Title as="h1" style={{fontSize:"2.4rem"}}>ÉLIXIR <em>UI</em></Title>
        <div style={{display:"flex", gap:10, alignItems:"center"}}>
          <LangSwitch options={[{code:"uk",label:"УКР"},{code:"en",label:"EN"}]} value={lang} onChange={setLang} />
          <ThemeToggle theme={theme} onChange={setTheme} />
        </div>
      </div>

      <Eyebrow>Buttons &amp; chips</Eyebrow>
      <div style={{display:"flex", gap:12, flexWrap:"wrap", alignItems:"center"}}>
        <Button variant="primary">View collection</Button>
        <Button variant="ghost">How we craft</Button>
        <Chip active={filter==="all"} onClick={()=>setFilter("all")}>All</Chip>
        <Chip active={filter==="woody"} onClick={()=>setFilter("woody")}>Woody</Chip>
        <Chip active={filter==="floral"} onClick={()=>setFilter("floral")}>Floral</Chip>
        <Tag>Bestseller</Tag>
      </div>

      <Eyebrow>Stats</Eyebrow>
      <div style={{display:"flex", gap:40}}>
        <Stat value="12" label="author compositions" />
        <Stat value="100%" label="handmade" />
        <Stat value="48 h" label="delivery" />
      </div>

      <Eyebrow>Product cards</Eyebrow>
      <div style={{display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:22}}>
        <ProductCard name="Nuit Noir" tag="Bestseller" notes="Oud · black plum · frankincense" volume="50 ml · parfum" price="8 900 ₴" bottleFrom="#3a2b3f" bottleTo="#1c1420" />
        <ProductCard name="Figue Verte" tag="New" notes="Fig · dew · green leaves" volume="50 ml · parfum" price="7 400 ₴" bottleFrom="#3f4a35" bottleTo="#1d2416" />
        <ProductCard name="Rose Cendrée" notes="Damask rose · patchouli · smoke" volume="50 ml · parfum" price="9 600 ₴" bottleFrom="#4a2f38" bottleTo="#24141a" />
      </div>

      <Eyebrow>Form field</Eyebrow>
      <div style={{maxWidth:360, display:"grid", gap:14}}>
        <Field label="Name" placeholder="How should we address you" />
        <Field label="Message" multiline placeholder="Tell us what scent you're looking for" />
        <Button variant="primary" block>Send request</Button>
      </div>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<Gallery />);
