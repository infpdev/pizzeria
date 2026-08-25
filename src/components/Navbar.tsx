import { Card } from "./ui/card"
import { Button } from "./ui/button"
import { ShoppingCart } from "lucide-react"
import type { page } from "@/App"
import { useCart } from "@/hooks/useCart"
import { useEffect, useState } from "react"

interface NavBarProps {
  page: page
  setPage: (page: page) => void
  title?: string
  subText?: string
}

function NavBar({ page , setPage, title, subText }: NavBarProps) {
  const visible = page !== ""
  const [showNav, setShowNav] = useState(true)

  useEffect(() => {
    const showIfVisible = () => {
      if (visible) {
        setShowNav(true)
      } else {
        setShowNav(false)
      }
    }
    showIfVisible()
  }, [visible])

  const { totalItems } = useCart()

  // if (!visible) return null

  return (
    <div
      className={`sticky top-0 z-10 max-h-28 overflow-hidden ${
        showNav ? "h-28 opacity-100" : "h-0 opacity-0"
      }`}
    >
      <Card className="w-full divide-y rounded-none border-y p-5 shadow-md">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-5">
            {/* Logo */}
            <button
              title="Go to home page"
              onClick={() => setPage("")}
              className="flex items-center gap-2"
            >
              <div className="flex items-center gap-2">
                <img
                  src="/images/Pizzeria.png"
                  alt="Pizzeria Logo"
                  className="h-12 w-12 rounded-full shadow-md"
                />

                <p className="lobster-two-regular -translate-y-0.5 text-[2rem]">
                  Pizzeria
                </p>
              </div>
            </button>

            {/* Page Title + Sub Text */}
            {title && (
              <div className="flex flex-col border-l border-border pl-5">
                <span className="text-lg leading-tight font-bold">{title}</span>

                <span className="text-sm text-muted-foreground">{subText}</span>
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-7 text-xl">
            <button
              onClick={() => setPage("order")}
              disabled={page === "order"}
            >
              Order
            </button>

            <button
              onClick={() => setPage("build")}
              disabled={page === "build"}
            >
              Build Your Pizza
            </button>

            <Button
              className="manrope-400 bg-yellow-600 px-5 py-6 font-bold text-white hover:bg-yellow-600/80"
              onClick={() => setPage("cart")}
              disabled={page === "cart"}
            >
              <span className="relative mr-2 flex items-center justify-center">
                <ShoppingCart className="h-7! w-7!" />

                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-background px-1 text-xs font-bold text-foreground">
                    {totalItems}
                  </span>
                )}
              </span>
              Shopping Cart
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default NavBar
