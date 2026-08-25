import { VegBadge } from "@/components/PizzaCard"
import { Button } from "@/components/ui/button"
import type { page } from "@/App"
import type { Pizza } from "@/types/pizza"
import { ChefHat, ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react"
import { useEffect, useState } from "react"

const INTERVAL_MS = 5000

function PizzaCarousel({
  pizzas,
  setPage,
  setBuildSelection,
}: {
  pizzas: Pizza[]
  setPage: (page: page) => void
  setBuildSelection: (pizza: Pizza) => void
}) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || pizzas.length <= 1) return

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % pizzas.length)
    }, INTERVAL_MS)

    return () => clearInterval(interval)
  }, [paused, pizzas.length])

  if (pizzas.length === 0) return null

  return (
    <div
      className="group absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="h-full w-full overflow-hidden">
        <div
          className="flex h-full transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {pizzas.map((pizza) => (
            <div key={pizza._id} className="relative h-full w-full shrink-0">
              {/* Full-bleed slide image */}
              <img
                src={pizza.image}
                alt={pizza.name}
                className="absolute inset-0 h-full w-full object-cover blur-sm brightness-50"
              />

              {/* Bottom-left caption + actions */}
              <div className="absolute bottom-6 left-6 z-10 flex max-w-2xl translate-x-0 flex-col items-start gap-3 rounded-2xl bg-background/50 p-4 backdrop-blur-[2px] transition-transform duration-300 group-hover:translate-x-14">
                <div className="flex items-center gap-3">
                  <h3 className="text-3xl font-bold text-white drop-shadow-md md:text-4xl">
                    {pizza.name}
                  </h3>

                  <span className="translate-y-1/5">
                    <VegBadge useBg={true} isVeg={pizza.isVeg} />
                  </span>
                </div>

                <p className="line-clamp-2 text-sm text-white/85 drop-shadow-md md:text-base">
                  {pizza.description}
                </p>

                <div className="mt-1 flex items-center gap-4">
                  <Button
                    className="bg-yellow-600 px-6 py-6 text-base! font-bold text-background hover:bg-yellow-600/80"
                    onClick={() => setPage("order")}
                  >
                    <ShoppingCart />
                    Order Now
                  </Button>

                  <Button
                    className="bg-yellow-600 px-6 py-6 text-base! font-bold text-background hover:bg-yellow-600/80"
                    onClick={() => {
                      setBuildSelection(pizza)
                      setPage("build")
                    }}
                  >
                    <ChefHat />
                    Customize
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next controls */}
      <button
        aria-label="Previous pizza"
        onClick={() =>
          setIndex((prev) => (prev - 1 + pizzas.length) % pizzas.length)
        }
        className={`absolute top-0 left-0 z-20 flex h-full w-16 items-center justify-center text-foreground opacity-0 transition-all duration-300 ${paused ? "bg-background/50 opacity-100" : "-translate-x-full opacity-0"}`}
      >
        <ChevronLeft className="h-10 w-10" />
      </button>

      <button
        aria-label="Next pizza"
        onClick={() => setIndex((prev) => (prev + 1) % pizzas.length)}
        className={`absolute top-0 right-0 z-20 flex h-full w-16 items-center justify-center text-foreground opacity-0 transition-all duration-300 ${paused ? "bg-background/50 opacity-100" : "translate-x-full opacity-0"}`}
      >
        <ChevronRight className="h-10 w-10" />
      </button>
    </div>
  )
}

export default PizzaCarousel
