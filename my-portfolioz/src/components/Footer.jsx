import './Footer.css'

function Footer() {
  return (
    <footer className="my-footer">
      &copy; {new Date().getFullYear()} MyPortfolio. All rights reserved.
    </footer>
  )
}

export default Footer