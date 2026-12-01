
import { Check, Code2, Sparkles } from "lucide-react";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Separator } from "../ui/separator";

export default function AuthShowcase() {
  return (
    <aside
      className="relative hidden min-h-screen flex-col justify-center overflow-hidden bg-slate-950 px-12 py-6 text-white lg:flex xl:px-20"
      aria-label="About the CodeRabbit project review workspace"
    >
      {/* Background Orbs */}
      <span
        className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-orange-500/20 blur-3xl"
        aria-hidden="true"
      />

      <span
        className="pointer-events-none absolute -bottom-32 -left-32 size-96 rounded-full bg-purple-600/20 blur-3xl"
        aria-hidden="true"
      />

      <section className="relative z-10 mx-auto w-full max-w-xl">

        <h2 className="text-5xl font-bold leading-tight tracking-tight xl:text-6xl">
          Build boldly. {" "}
          <span className="bg-linear-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
            Get better.
          </span>
        </h2>
        <Badge className="w-fit gap-2 border border-orange-500/20 bg-orange-500/10 px-3 text-orange-400 hover:bg-orange-500/10">
          <Sparkles className="size-3.5" />
          A BETTER WAY TO GROW
        </Badge>

 
        {/* Review Preview Card */}
        <Card className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-white shadow-2xl shadow-black/20 backdrop-blur-xl">
          <CardHeader className="flex-row items-center gap-3 space-y-0 border-b border-white/10 p-5">
            <Avatar className="size-11 rounded-xl border border-orange-500/30 bg-orange-500/10">
              <AvatarFallback className="rounded-xl bg-orange-500/10 font-bold text-orange-400">
                CR
              </AvatarFallback>
            </Avatar>

            <section className="min-w-0 flex-1 space-y-1">
              <CardTitle className="text-sm font-semibold text-white">
                Your project workspace
              </CardTitle>

              <CardDescription className="text-xs text-slate-400">
                A clearer path from idea to impact
              </CardDescription>
            </section>

            <Badge className="shrink-0 gap-1 border border-green-500/20 bg-green-500/10 text-green-400 hover:bg-green-500/10">
              <Check className="size-3" />
              Mentor-led
            </Badge>
          </CardHeader>

          <CardContent className="space-y-6 p-5">
            <section className="flex items-center gap-4">
              <Avatar className="size-11 rounded-xl bg-white/10">
                <AvatarFallback className="rounded-xl bg-white/10 text-orange-400">
                  <Code2 className="size-5" />
                </AvatarFallback>
              </Avatar>

              <section className="space-y-1">
                <h3 className="text-sm font-semibold text-white">
                  Ideas worth sharing
                </h3>

                <p className="text-xs text-slate-400">
                  Projects · Feedback · Growth
                </p>
              </section>
            </section>

            <Separator className="bg-white/10" />

            <section className="space-y-4">
              <span className="block h-1 w-12 rounded-full bg-linear-to-r from-orange-500 to-amber-300" />

              <p className="text-sm leading-7 text-slate-300">
                Every thoughtful review is a chance to learn, improve, and make
                your next idea even stronger.
              </p>

              <p className="text-[10px] font-semibold tracking-[0.2em] text-orange-400">
                YOUR NEXT STEP STARTS HERE
              </p>
            </section>
          </CardContent>
        </Card>

        {/* Footer */}
        <footer className="mt-12 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-slate-500">
          <span className="size-2 rounded-full bg-orange-500" />
          BUILD · SHARE · IMPROVE
        </footer>
      </section>
    </aside>
  );
}
