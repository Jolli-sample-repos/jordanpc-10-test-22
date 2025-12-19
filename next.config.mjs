import nextra from 'nextra'

const withNextra = nextra({
  // Theme is configured in layout for App Router
})

export default withNextra({
  reactStrictMode: true,
  async redirects() {
    return [
    { source: '/10', destination: '/10-doc', permanent: true }
    ]
  },
})
