import React from "react"
import { Link, graphql } from "gatsby"
import Layout from "../components/layout"
import * as styles from "./one-img.module.css"
import { GatsbyImage, getImage, getSrc } from "gatsby-plugin-image"
import SEO from '../components/SEO/SEO'

export default ({ data }) => {
  const post = data.markdownRemark
  return (
    <Layout>
      <SEO 
        title={post.frontmatter.title}
        desc={post.frontmatter.description}
        banner={getSrc(post.frontmatter.featuredImage)}
        pathname={post.fields.slug}
        article
        node={post.parent}
      />
      <h1 className={styles.title}>{post.frontmatter.title}</h1>
      <h1 className={styles.description}>{post.frontmatter.description}</h1>
      <GatsbyImage className={styles.image} image={getImage(post.frontmatter.featuredImage)} alt="" />
      <div className={styles.content} dangerouslySetInnerHTML={{ __html: post.html }} />
      <Link style={{ fontSize: `20px` }} to='/art'>>> Back</Link>
      <br/><br/><br/><br/>
    </Layout>
  )
}

export const query = graphql`
  query($slug: String!) {
    markdownRemark(fields: { slug: { eq: $slug } }) {
      excerpt
      html
      frontmatter {
        title
        description
        featuredImage {
          childImageSharp {
            gatsbyImageData(
              layout: FULL_WIDTH
              placeholder: BLURRED
              breakpoints: [125, 250, 500, 750, 1000, 1500]
              sizes: "(max-width: 500px) 100vw, 500px"
            )
          }
        }
      }
      fields {
        slug
      }
      parent {
        ... on File {
          birthTime(fromNow: false)
          modifiedTime(fromNow: false)
        }
      }
    }
  }
`