import React from "react"
import { Link } from "gatsby"

import Layout from "../components/layout"
import * as styles from "./404.module.css"
import SEO from '../components/SEO/SEO'

const NotFound = () => (
  <Layout>
    <SEO title="Page not found" pathname="/404/" />
    <div className={styles.container}>
      <h1>404</h1>
      <p>This page doesn't exist.</p>
      <Link to='/'>>> Home</Link>
    </div>
  </Layout>
)

export default NotFound
