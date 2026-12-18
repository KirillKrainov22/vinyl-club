export const byId = { id: 'asc' } as const;
export const vinylRelations = { artist: true, label: true } as const;
export const withVinyls = { vinyls: { orderBy: byId, include: vinylRelations } } as const;
