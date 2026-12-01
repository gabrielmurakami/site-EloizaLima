
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			// Type roles: purpose, not values. Display/headline/title are Gloock; lede/body/label are Hanken.
			fontSize: {
				display: ['clamp(2.9rem, 7vw, 6rem)', { lineHeight: '0.98', letterSpacing: '-0.025em' }],
				headline: ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1.03', letterSpacing: '-0.02em' }],
				title: ['clamp(1.75rem, 2.9vw, 2.625rem)', { lineHeight: '1.1', letterSpacing: '-0.012em' }],
				'title-sm': ['1.375rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
				lede: ['clamp(1.1875rem, 1.4vw, 1.3125rem)', { lineHeight: '1.6' }],
				body: ['1.0625rem', { lineHeight: '1.6' }],
				label: ['0.9375rem', { lineHeight: '1.45', letterSpacing: '0.005em' }],
			},
			fontFamily: {
				sans: ['"Hanken Grotesk"', '"Hanken Grotesk Fallback"', 'system-ui', 'sans-serif'],
				display: ['Gloock', '"Gloock Fallback"', 'Georgia', 'serif'],
			},
			colors: {
				navy: {
					DEFAULT: 'hsl(var(--navy) / <alpha-value>)',
					deep: 'hsl(var(--navy-deep) / <alpha-value>)'
				},
				stone: 'hsl(var(--stone) / <alpha-value>)',
				paper: 'hsl(var(--paper) / <alpha-value>)',
				'ink-soft': 'hsl(var(--ink-soft) / <alpha-value>)',
				'error-light': 'hsl(var(--error-light) / <alpha-value>)',
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'fade-in': {
					'0%': {
						opacity: '0',
						transform: 'translateY(20px)'
					},
					'100%': {
						opacity: '1',
						transform: 'translateY(0)'
					}
				},
				'fade-in-up': {
					'0%': {
						opacity: '0',
						transform: 'translateY(10px)'
					},
					'100%': {
						opacity: '1',
						transform: 'translateY(0)'
					}
				}
			},
			animation: {
				'fade-in': 'fade-in 0.6s ease-out',
				'fade-in-up': 'fade-in-up 0.4s ease-out'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
