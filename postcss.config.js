module.exports = ({ env }) => ({
  plugins: {
		'@tailwindcss/postcss': {},
		'postcss-nested': {},
		cssnano: env === 'production' ? { 
			options: { discardComments: { removeAll: true } }
		} : false
  }
})
