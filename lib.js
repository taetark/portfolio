// builds a path to a file in public/images that works on any GitHub Pages address
export const img = (name) => `${import.meta.env.BASE_URL}images/${name}`
