// Inlined from GAIA's `@/features/onboarding/constants/houses`. Maps a house
// name to the wallpaper used as the holo card's background image.
const HOUSES: Record<string, { image: string }> = {
	frostpeak: { image: '/images/site/wallpapers/holo/frostpeak.webp' },
	greenvale: { image: '/images/site/wallpapers/holo/greenvale.webp' },
	mistgrove: { image: '/images/site/wallpapers/holo/mistgrove.webp' },
	bluehaven: { image: '/images/site/wallpapers/holo/bluehaven.webp' },
};

export function getHouseImage(house?: string): string {
	if (!house) return HOUSES.bluehaven.image;
	const key = house.toLowerCase();
	return (HOUSES[key] ?? HOUSES.bluehaven).image;
}
