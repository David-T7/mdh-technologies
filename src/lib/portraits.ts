/**
 * Founder photos in /public/team, used as they are: never enlarged past their
 * own size (width and height here are the files' real pixels). Metadata has
 * been stripped from each file. A founder without an entry shows initials.
 */
export const portraits: Record<string, { src: string; width: number; height: number }> = {
  mhreteabe: { src: "/team/mhreteabe.jpg", width: 285, height: 285 },
  dawit: { src: "/team/dawit-portrait.jpg", width: 300, height: 300 },
  hemen: { src: "/team/hemen.jpg", width: 443, height: 554 },
};
