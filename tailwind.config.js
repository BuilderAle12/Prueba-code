import animate from 'tailwindcss-animate'
const c=v=>`hsl(var(--${v}) / <alpha-value>)`
export default{content:['./index.html','./src/**/*.{ts,tsx}'],theme:{extend:{
colors:{bg:c('bg'),surface:c('surface'),'text-primary':c('text'),muted:c('muted'),stroke:c('stroke')},
fontFamily:{body:['Inter','sans-serif'],display:['"Instrument Serif"','serif']}}},plugins:[animate]}
