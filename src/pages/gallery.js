import React from "react"
import { graphql } from "gatsby"

import Layout from "../components/layout"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

export default ({ data }) => (
  <Layout>
    <h1>Gallery</h1>
    <div className='gallery'>
      {data.images.edges.map(edge => 
          <GatsbyImage image={getImage(edge.node)} alt="" style={{ display: `inline-block` }} />
        )}
    </div>
  </Layout>
)

export const query = graphql`
  query {
    images: allFile(
      filter: {relativeDirectory: {eq: "gallery"}}
      sort: {relativePath: ASC}
    ) {
      edges {
        node {
          childImageSharp {
            gatsbyImageData(layout: FIXED, width: 200, height: 200, placeholder: BLURRED)
          }
        }
      }
    }
  }
`
