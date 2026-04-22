import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MapPin, Phone, Mail, Clock, Facebook, Cigarette, Flame,
  Sparkles, Wind, Package, Zap, Star, Users
} from "lucide-react";

const products = [
  { icon: Wind, title: "Vape Devices & Starter Kits", desc: "From beginner-friendly to advanced mods." },
  { icon: Sparkles, title: "E-Liquids & Flavors", desc: "Hundreds of profiles. Salt nic & freebase." },
  { icon: Zap, title: "Disposable Vapes", desc: "Grab-and-go top brands always in stock." },
  { icon: Package, title: "Glassware & Accessories", desc: "Pieces, rigs, and everything around them." },
  { icon: Cigarette, title: "Papers, Wraps & Grinders", desc: "Roll your own — we've got the essentials." },
  { icon: Flame, title: "Lighters, Torches & Extras", desc: "Spark up with quality you can rely on." },
];

const reasons = [
  { title: "Only Shop Downtown", desc: "Lynchburg's exclusive vape & smoke destination on Main Street." },
  { title: "Curated Selection", desc: "Hand-picked for beginners and seasoned customers alike." },
  { title: "Friendly Experts", desc: "Staff who actually know the products — and your name." },
  { title: "Community First", desc: "Raffles, giveaways, and seasonal promotions year-round." },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground noise">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-sm bg-gradient-ember animate-ember flex items-center justify-center">
              <Flame className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-[Bebas_Neue] text-xl tracking-widest">Lynchburg Smoke Hub</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-smooth">About</a>
            <a href="#products" className="hover:text-foreground transition-smooth">Products</a>
            <a href="#why" className="hover:text-foreground transition-smooth">Why Us</a>
            <a href="#visit" className="hover:text-foreground transition-smooth">Visit</a>
          </nav>
          <Button variant="default" className="bg-gradient-ember hover:opacity-90 text-primary-foreground border-0" asChild>
            <a href="tel:4346166643">Call Shop</a>
          </Button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-hero">
        {/* Smoke blobs */}
        <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-primary/20 blur-[120px] animate-smoke" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-accent/20 blur-[140px] animate-smoke" style={{ animationDelay: '2s' }} />

        <div className="container relative z-10 grid lg:grid-cols-12 gap-12 items-center py-20">
          <div className="lg:col-span-7 space-y-8">
            <Badge className="bg-secondary text-foreground border border-border px-4 py-1.5 rounded-full text-xs uppercase tracking-[0.2em]">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" /> Open Now
            </Badge>
            <h1 className="text-5xl md:text-7xl lg:text-8xl leading-[0.95] font-bold">
              Downtown Lynchburg's Home for{" "}
              <span className="text-gradient-ember">Vape, Smoke</span>{" "}
              & Accessories.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              The only vape & smoke shop in downtown Lynchburg. Curated selection,
              knowledgeable staff, and a community-first vibe — right on Main Street.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button size="lg" className="bg-gradient-ember hover:opacity-90 text-primary-foreground border-0 shadow-ember h-14 px-8 text-base" asChild>
                <a href="#visit"><MapPin className="mr-2 w-5 h-5" /> Visit the Shop</a>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-base border-border hover:bg-secondary" asChild>
                <a href="#products">Browse Products</a>
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><Star className="w-4 h-4 text-accent fill-accent" /> Locally owned</div>
              <div className="flex items-center gap-2"><Users className="w-4 h-4 text-accent" /> Growing community</div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] rounded-lg border border-border bg-card overflow-hidden relative shadow-glow">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-accent/30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <Flame className="w-24 h-24 mx-auto text-primary animate-ember rounded-full" />
                  <p className="font-[Bebas_Neue] text-3xl tracking-widest text-foreground/80">Hero Image</p>
                  <p className="text-sm text-muted-foreground">Vape culture · Main Street vibes</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-lg p-4 shadow-ember hidden md:block">
              <p className="font-[Bebas_Neue] text-2xl text-gradient-ember">809 Main St</p>
              <p className="text-xs text-muted-foreground">Lynchburg, VA</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 md:py-32 border-t border-border">
        <div className="container grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">About the Hub</p>
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">
              A local shop with a <span className="text-gradient-ember">downtown soul</span>.
            </h2>
            <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
              <p>
                Lynchburg Smoke Hub is the local vape & smoke shop serving the
                downtown community — known for friendly service and a carefully
                curated selection of products.
              </p>
              <p>
                We're more than a storefront. From raffles and seasonal promotions
                to community posts and giveaways, we stay connected with our
                customers and the neighborhood that supports us.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: MapPin, label: "Address", value: "809 Main St, Lynchburg, VA" },
              { icon: Phone, label: "Phone", value: "(434) 616-6643", href: "tel:4346166643" },
              { icon: Mail, label: "Email", value: "lynchburgsmokehub@gmail.com", href: "mailto:lynchburgsmokehub@gmail.com" },
              { icon: Clock, label: "Status", value: "Open Now" },
            ].map((item) => (
              <Card key={item.label} className="bg-card border-border p-6 hover:border-primary/50 transition-smooth group">
                <item.icon className="w-6 h-6 text-primary mb-4 group-hover:scale-110 transition-smooth" />
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="text-foreground font-medium hover:text-primary transition-smooth break-words">{item.value}</a>
                ) : (
                  <p className="text-foreground font-medium break-words">{item.value}</p>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="py-24 md:py-32 bg-secondary/30 border-y border-border">
        <div className="container">
          <div className="max-w-2xl mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">Products & Supplies</p>
            <h2 className="text-4xl md:text-6xl leading-tight">
              Everything you need, <span className="text-gradient-ember">all under one roof</span>.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((p) => (
              <Card key={p.title} className="bg-card border-border p-8 hover:border-primary/50 hover:-translate-y-1 transition-smooth group">
                <div className="w-12 h-12 rounded-md bg-gradient-ember flex items-center justify-center mb-6 group-hover:shadow-ember transition-smooth">
                  <p.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-2xl mb-3 tracking-wide">{p.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
              </Card>
            ))}
          </div>

          <Card className="mt-8 bg-gradient-ember border-0 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary-foreground/80 mb-2">Limited Time</p>
              <h3 className="text-3xl md:text-4xl text-primary-foreground">🎃 Spooky Season — Scary Good Deals</h3>
            </div>
            <Button size="lg" variant="secondary" className="bg-background text-foreground hover:bg-card h-12 px-6">
              Stop In Today
            </Button>
          </Card>
        </div>
      </section>

      {/* WHY */}
      <section id="why" className="py-24 md:py-32">
        <div className="container">
          <div className="max-w-2xl mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">Why Choose Us</p>
            <h2 className="text-4xl md:text-6xl leading-tight">
              Built for the <span className="text-gradient-ember">downtown crowd</span>.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-lg overflow-hidden border border-border">
            {reasons.map((r, i) => (
              <div key={r.title} className="bg-background p-8 hover:bg-secondary/50 transition-smooth">
                <p className="font-[Bebas_Neue] text-5xl text-gradient-ember mb-4">0{i + 1}</p>
                <h3 className="text-xl mb-3 tracking-wide">{r.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="py-24 md:py-32 bg-secondary/30 border-y border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">Community & Socials</p>
              <h2 className="text-4xl md:text-6xl leading-tight">
                Always a little <span className="text-gradient-ember">something happening</span>.
              </h2>
            </div>
            <a
              href="https://www.facebook.com/LynchburgSmokeHub/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-foreground hover:text-primary transition-smooth font-medium"
            >
              <Facebook className="w-5 h-5" />
              Follow on Facebook
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mb-10">
            {[
              { tag: "Spooky Season", title: "Scary Good Deals", desc: "Themed promotions all month long for our Halloween crew." },
              { tag: "Raffle", title: "Latest Winner Announced", desc: "Congrats to our most recent raffle winner — more drops soon!" },
              { tag: "New Arrivals", title: "Fresh Stock This Week", desc: "New flavors, glass, and accessories on the shelves now." },
            ].map((post) => (
              <Card key={post.title} className="bg-card border-border overflow-hidden group hover:border-primary/50 transition-smooth">
                <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-accent/20 relative flex items-center justify-center border-b border-border">
                  <p className="text-muted-foreground text-sm">Post Image</p>
                  <Badge className="absolute top-4 left-4 bg-background/80 backdrop-blur border-border text-foreground">{post.tag}</Badge>
                </div>
                <div className="p-6">
                  <h3 className="text-xl mb-2 tracking-wide">{post.title}</h3>
                  <p className="text-muted-foreground text-sm">{post.desc}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="flex items-center gap-8 justify-center pt-8 border-t border-border">
            <div className="text-center">
              <p className="font-[Bebas_Neue] text-4xl text-gradient-ember">76</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Followers</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <p className="font-[Bebas_Neue] text-4xl text-gradient-ember">44</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Following</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <p className="font-[Bebas_Neue] text-4xl text-gradient-ember">1</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Downtown Shop</p>
            </div>
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" className="py-24 md:py-32">
        <div className="container grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">Hours & Location</p>
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">
              Stop by on <span className="text-gradient-ember">Main Street</span>.
            </h2>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4 p-4 rounded-md bg-card border border-border">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">809 Main St, Lynchburg, VA</p>
                  <p className="text-sm text-muted-foreground">Street parking available downtown</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-md bg-card border border-border">
                <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div className="w-full">
                  <p className="font-medium mb-2">Store Hours</p>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-muted-foreground">
                    <span>Mon – Thu</span><span>10:00 AM – 9:00 PM</span>
                    <span>Fri – Sat</span><span>10:00 AM – 10:00 PM</span>
                    <span>Sunday</span><span>12:00 PM – 7:00 PM</span>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-md bg-card border border-border">
                <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <a href="tel:4346166643" className="font-medium hover:text-primary transition-smooth">(434) 616-6643</a>
              </div>
            </div>
          </div>

          <div className="aspect-square rounded-lg overflow-hidden border border-border shadow-ember">
            <iframe
              title="Lynchburg Smoke Hub Location"
              src="https://www.google.com/maps?q=809+Main+St,+Lynchburg,+VA&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              className="grayscale contrast-125 hover:grayscale-0 transition-smooth"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-secondary/30">
        <div className="container py-16">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-sm bg-gradient-ember flex items-center justify-center">
                  <Flame className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-[Bebas_Neue] text-xl tracking-widest">Lynchburg Smoke Hub</span>
              </div>
              <p className="text-muted-foreground text-sm max-w-md leading-relaxed">
                Downtown Lynchburg's only vape & smoke shop. A hub for smokers,
                vapers, and accessory shoppers — built around community, variety,
                and convenience.
              </p>
              <p className="text-xs text-muted-foreground mt-4">
                Roanoke-Salem Business Center
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-foreground mb-4">Visit</p>
              <p className="text-sm text-muted-foreground">809 Main St</p>
              <p className="text-sm text-muted-foreground">Lynchburg, VA</p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-foreground mb-4">Contact</p>
              <a href="tel:4346166643" className="block text-sm text-muted-foreground hover:text-primary transition-smooth">(434) 616-6643</a>
              <a href="mailto:lynchburgsmokehub@gmail.com" className="block text-sm text-muted-foreground hover:text-primary transition-smooth break-all">lynchburgsmokehub@gmail.com</a>
              <a
                href="https://www.facebook.com/LynchburgSmokeHub/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth mt-3"
              >
                <Facebook className="w-4 h-4" /> Facebook
              </a>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} Lynchburg Smoke Hub. All rights reserved.</p>
            <p>Must be 21+ to purchase tobacco and vape products.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
