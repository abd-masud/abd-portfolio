import { Navigation } from "../Navigation/Navigation"
import { About } from "../About/About"

export const Layout = () => {
  return (
    <div className="max-w-screen-2xl mx-auto px-6">
        <div className="sticky top-2 z-50 shadow-sm">
          <Navigation />
        </div>
        <About />
    </div>
    )
}