import { Cpu, Wrench, Copy, Key, ChevronRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  garageName: z.string().min(2, "Garage Name is required"),
  phone: z.string().min(8, "Valid phone number is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Home() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      garageName: "",
      phone: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast.success("Message sent successfully. We will contact you shortly.");
    form.reset();
  }

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-6 h-6 text-primary" />
            <span className="font-bold text-xl tracking-tight">VORTEX<span className="text-primary">.DIAG</span></span>
          </div>
          <Button variant="ghost" className="font-mono text-sm" onClick={scrollToContact}>
            [ CONTACT ]
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs mb-4">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              SYSTEM ONLINE
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tighter">
              Professional Mobile Car <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Diagnostics & Tuning</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
              Advanced dealer-level software solutions, module cloning, and chiptuning delivered straight to your workshop floor. Covering Oirschot, Best, and Eindhoven region.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="h-14 px-8 text-base font-medium rounded-none bg-primary hover:bg-primary/90" onClick={scrollToContact} data-testid="button-contact-hero">
                Contact Specialist <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
          <div className="hidden md:block relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-50 blur-3xl rounded-full"></div>
            <div className="border border-border bg-card p-6 relative z-10 shadow-2xl overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
              <div className="font-mono text-sm text-muted-foreground space-y-2 opacity-70 group-hover:opacity-100 transition-opacity">
                <p>{`> INIT DIAGNOSTIC SEQUENCE...`}</p>
                <p>{`> SCANNING MODULES [OK]`}</p>
                <p>{`> READING DTCs...`}</p>
                <p className="text-destructive">{`> 2 FAULTS DETECTED IN ENGINE CONTROL MODULE`}</p>
                <p>{`> ESTABLISHING SECURE CONNECTION...`}</p>
                <p className="text-primary animate-pulse">{`> AWAITING INPUT_`}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <div className="w-8 h-1 bg-primary"></div>
              Bypass the Dealer
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We're a mobile specialist helping independent garages bypass expensive dealer visits. We come to your location with high-end master diagnostic and programming hardware to resolve complex software lockouts, component protections, and vehicle faults — instantly, on your shop floor.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold tracking-tight">Core Services</h2>
            <p className="text-muted-foreground font-mono mt-4">SELECT_OPERATION</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-card border-border hover:border-primary/50 transition-colors group rounded-none">
              <CardContent className="p-8">
                <Wrench className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-3">Advanced Vehicle Diagnostics & Fault Tracing</h3>
                <p className="text-muted-foreground">Deep-level scanning, live data logging, and precise fault isolation using dealer-grade protocols across all major brands.</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border hover:border-primary/50 transition-colors group rounded-none">
              <CardContent className="p-8">
                <Cpu className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-3">ECU Remapping & Chip Tuning</h3>
                <p className="text-muted-foreground">Custom Stage 1 & 2 maps. Professional solutions for DPF, EGR, and AdBlue systems tailored to your client's needs.</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors group rounded-none">
              <CardContent className="p-8">
                <Copy className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-3">Module Cloning, Flashing & Coding</h3>
                <p className="text-muted-foreground">Direct EEPROM/Flash reads for module replacement. SCN coding, adaptations, and retrofits programmed on-site.</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors group rounded-none">
              <CardContent className="p-8">
                <Key className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-3">Component Protection & Key Programming</h3>
                <p className="text-muted-foreground">Removal of component protection on VAG/BMW. Secure dealer-level key programming and immobilizer adaptation.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold tracking-tight mb-6">Request Service</h2>
            <p className="text-muted-foreground mb-12 max-w-md">
              Available for independent garages in the Oirschot, Best, and Eindhoven region. Fill out the form or reach out directly for urgent diagnostic support.
            </p>
            
            <div className="space-y-6 font-mono text-sm">
              <div className="flex items-center gap-4 border border-border p-4">
                <span className="text-muted-foreground">EMAIL:</span>
                <a href="mailto:info@vortexautodiagnostics.nl" className="text-primary hover:underline transition-all">info@vortexautodiagnostics.nl</a>
              </div>
              <div className="flex items-center gap-4 border border-border p-4">
                <span className="text-muted-foreground">KvK / Chamber of Commerce:</span>
                <span className="text-foreground">99894343</span>
              </div>
            </div>
          </div>

          <div className="bg-background border border-border p-8 relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono uppercase text-xs text-muted-foreground">Contact Name</FormLabel>
                      <FormControl>
                        <Input className="bg-card border-border focus-visible:ring-primary rounded-none" {...field} data-testid="input-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="garageName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono uppercase text-xs text-muted-foreground">Garage / Business Name</FormLabel>
                      <FormControl>
                        <Input className="bg-card border-border focus-visible:ring-primary rounded-none" {...field} data-testid="input-garageName" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono uppercase text-xs text-muted-foreground">Phone Number</FormLabel>
                      <FormControl>
                        <Input type="tel" className="bg-card border-border focus-visible:ring-primary rounded-none" {...field} data-testid="input-phone" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono uppercase text-xs text-muted-foreground">Vehicle Issue / Required Service</FormLabel>
                      <FormControl>
                        <Textarea 
                          className="min-h-[120px] bg-card border-border focus-visible:ring-primary rounded-none resize-none" 
                          {...field} 
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full h-12 rounded-none bg-primary hover:bg-primary/90 font-mono text-sm tracking-widest" data-testid="button-submit">
                  TRANSMIT REQUEST
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border text-center text-muted-foreground font-mono text-xs">
        <p>&copy; {new Date().getFullYear()} VORTEX AUTO DIAGNOSTICS. ALL SYSTEMS NOMINAL.</p>
      </footer>
    </div>
  );
}