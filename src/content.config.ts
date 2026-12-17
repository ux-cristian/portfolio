import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Cada caso de estudio vive en src/content/projects/<id>/ con un archivo por idioma
// (es.md, en.md) y sus imágenes. El id de cada entrada es "<id>/<idioma>".
// Los campos de texto aceptan Markdown (negritas, enlaces, listas).
const projects = defineCollection({
  loader: glob({
    pattern: "*/{es,en}.md",
    base: "./src/content/projects",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: ({ image }) => {
    // Imágenes estáticas: archivo relativo (./foto.webp), optimizado por Astro.
    // GIFs y vídeos: ruta en public/ (/projects/...), se sirven tal cual.
    const media = z.discriminatedUnion("type", [
      z.object({ type: z.literal("image"), src: image() }),
      z.object({ type: z.literal("gif"), src: z.string().startsWith("/") }),
      z.object({ type: z.literal("video"), src: z.string().startsWith("/") }),
    ]);

    return z.object({
      order: z.number(),
      title: z.string(),
      category: z.string(),
      description: z.string(),
      cover: image(),
      client: z.string(),
      date: z.string(),
      context: z.string(),
      challenge: z.string(),
      role: z.string(),
      solution: z.string(),
      process: z.array(
        z.object({
          title: z.string(),
          media,
          description: z.string(),
        }),
      ),
      // Opcional. Si existe, se muestra la sección "Resultados" y el primer
      // resultado con métrica se destaca en la tarjeta del proyecto.
      results: z
        .array(
          z.object({
            metric: z.string().optional(), // p. ej. "−40%", "3×", "+120"
            description: z.string(),
          }),
        )
        .optional(),
      learnings: z.array(z.string()),
      // Opcionales. `status` marca un proyecto en curso (p. ej. "En validación con el cliente")
      // y `nextSteps` muestra la sección "Próximos pasos".
      status: z.string().optional(),
      nextSteps: z.array(z.string()).optional(),
      team: z.string().optional(),
      tools: z.string().optional(),
      // false: el caso sigue publicado en su URL pero no aparece en la portada ni en "Otros casos".
      listed: z.boolean().default(true),
    });
  },
});

export const collections = { projects };
