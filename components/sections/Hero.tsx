import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { SparkleIcon, SunIcon } from "@/components/ui/Icons";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SquiggleUnderline } from "@/components/ui/SquiggleUnderline";
import { Sticker } from "@/components/ui/Sticker";
import type { HomeHeroContent } from "@/data/home";
import { cn } from "@/lib/cn";
import { accentToneClasses } from "@/lib/tone";

type HeroProps = {
  content: HomeHeroContent;
};

export function Hero({ content }: HeroProps) {
  const {
    badge,
    titleLines,
    titleHighlight,
    description,
    primaryCta,
    secondaryCta,
    avatars,
    proofTitle,
    proofText,
    photo,
    stickers,
  } = content;

  return (
    <section className="pt-10 md:pt-14 lg:pt-16">
      <Container className="grid items-center gap-10 md:gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <Badge>{badge}</Badge>
          <Heading as="h1" className="mt-5 mb-5 text-navy">
            {titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <SquiggleUnderline>{titleHighlight}</SquiggleUnderline>
          </Heading>
          <p className="max-w-copy text-body text-muted">{description}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Button href={primaryCta.href} className="w-full sm:w-auto">
              {primaryCta.label}
            </Button>
            <Button
              href={secondaryCta.href}
              variant="outline"
              className="w-full sm:w-auto"
            >
              {secondaryCta.label}
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ul className="flex pl-2.5" aria-hidden="true">
              {avatars.map((tone) => (
                <li
                  key={tone}
                  className={cn(
                    "-ml-2.5 grid size-10 place-items-center rounded-pill border-2 border-navy",
                    accentToneClasses[tone],
                  )}
                >
                  <SparkleIcon className="size-4 text-navy" />
                </li>
              ))}
            </ul>
            <div>
              <p className="text-small leading-[normal] font-bold text-navy">
                {proofTitle}
              </p>
              <p className="text-meta text-muted">{proofText}</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-hero rounded-feature bg-neon p-6 md:max-w-md md:p-8 lg:max-w-none lg:p-9">
          <PhotoFrame
            src={photo.src}
            alt={photo.alt}
            radius="arch"
            ratio="5 / 6"
            sizes="(min-width: 1024px) 450px, (min-width: 768px) 420px, 78vw"
            preload
          />
          <Sticker
            tone="lilac"
            className="top-5 left-2 -rotate-6 md:top-[60px] md:left-[-14px]"
          >
            {stickers.kToHs}
          </Sticker>
          <Sticker
            tone="pink"
            className="top-[52%] right-2 rotate-4 md:right-[-18px]"
          >
            {stickers.campus}
          </Sticker>
          <Sticker
            tone="yellow"
            className="bottom-8 left-4 -rotate-8 md:bottom-14 md:left-5"
          >
            {stickers.openDay}
          </Sticker>
          <SunIcon className="absolute -top-3 right-4 size-12 text-navy md:-top-5 md:right-5 md:size-16" />
        </div>
      </Container>
    </section>
  );
}
