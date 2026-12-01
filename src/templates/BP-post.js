import React from "react"
import { Link, graphql } from "gatsby"
import Layout from "../components/layout"
import * as styles from "./BP-post.module.css"
import { GatsbyImage, getImage, getSrc } from "gatsby-plugin-image"
import SEO from '../components/SEO/SEO'

export default ({ data }) => {
  const post = data.markdownRemark
  const front = post.frontmatter
  return (
    <Layout>
      <SEO 
        title={front.title}
        desc={front.description}
        banner={getSrc(front.img1)}
        pathname={post.fields.slug}
        article
        node={post.parent}
      />
      <h1 className={styles.title}>{front.title}</h1>
      <h1 className={styles.description}>{front.description}</h1>
      <div className={styles.container}>
        <GatsbyImage className={styles.imgTop} image={getImage(front.img1)} alt="" />
        <GatsbyImage className={styles.imgTop} image={getImage(front.img2)} alt="" />
      </div>
      <p className={styles.link}>
        You can check out <a href="https://aip.scitation.org/doi/full/10.1063/1.5049783" target="_blank" rel="noopener noreferrer">here</a> for more detail of this thesis.
      </p>
      <div className={styles.content}>{front.content1}</div>
      <div className={styles.container}>
        <GatsbyImage className={styles.imgMid} image={getImage(front.img3)} alt="" />
      </div>
      <div className={styles.content}>{front.content2}</div>
      <div className={styles.container}>
        <GatsbyImage className={styles.imgBot} image={getImage(front.img4)} alt="" />
      </div>
      <div className={styles.content}>{front.content3}</div>
      <Link style={{ fontSize: `20px` }} to='/science'>>> Back</Link>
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
        content1
        content2
        content3
        img1 {
          childImageSharp {
            gatsbyImageData(
              layout: FULL_WIDTH
              placeholder: BLURRED
              breakpoints: [125, 250, 500, 750, 1000, 1500]
              sizes: "(max-width: 500px) 100vw, 500px"
            )
          }
        }
        img2 {
          childImageSharp {
            gatsbyImageData(
              layout: FULL_WIDTH
              placeholder: BLURRED
              breakpoints: [125, 250, 500, 750, 1000, 1500]
              sizes: "(max-width: 500px) 100vw, 500px"
            )
          }
        }
        img3 {
          childImageSharp {
            gatsbyImageData(
              layout: FULL_WIDTH
              placeholder: BLURRED
              breakpoints: [125, 250, 500, 750, 1000, 1500]
              sizes: "(max-width: 500px) 100vw, 500px"
            )
          }
        }
        img4 {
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