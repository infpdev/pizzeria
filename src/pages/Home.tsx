import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import PizzaCarousel from "@/components/PizzaCarousel"
import { BookOpen, Salad, ChefHat, ShoppingCart } from "lucide-react"
import type { page } from "@/App"
import { useLoadingSpinner } from "@/context/loadingSpinner/useLoadingSpinner"
import { useCart } from "@/context/cartContext/useCart"
import { useEffect } from "react"
import type { Pizza } from "@/types/pizza"

interface HomeProps {
  setPage: (page: page) => void
  pizzas: Pizza[]
  setBuildSelection: (pizza: Pizza | null) => void
}

function Home({ setPage, pizzas, setBuildSelection }: HomeProps) {
  const { hideSpinner } = useLoadingSpinner()
  const { totalItems, loading } = useCart()

  useEffect(() => {
    if (!loading) hideSpinner()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading])

  useEffect(() => {
    if (pizzas.length) console.log("Pizzas fetched successfully:", pizzas)
  }, [pizzas])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-y-8 p-5">
      {/* Carousel Banner Wrapper */}
      <div className="shadow-subtle relative h-[55dvh] w-full overflow-hidden rounded-md">
        {/* Featured Pizzas Carousel (banner background) */}
        <PizzaCarousel
          pizzas={pizzas}
          setBuildSelection={setBuildSelection}
          setPage={setPage}
        />

        {/* Title + Navigation Wrapper */}
        <div className="absolute top-[20%] left-1/2 z-30 flex -translate-x-1/2 flex-col gap-5">
          <Card className="flex w-fit items-center rounded-2xl bg-gray-950 p-7 shadow-inherit backdrop-blur-sm">
            <div className="flex items-center gap-15 text-2xl">
              {/* Logo + Title */}
              <div className="flex items-center gap-2">
                <img
                  src="/images/Pizzeria.png"
                  alt="Pizzeria Logo"
                  className="h-16 w-16 rounded-full shadow-md"
                />
                <p className="lobster-two-regular -translate-y-0.5 text-[2.5rem]">
                  Pizzeria
                </p>
              </div>
              {/* Navigation Buttons */}
              <div className="flex items-center gap-10">
                <button className="" onClick={() => setPage("order")}>
                  Order
                </button>
                <button
                  className=""
                  onClick={() => {
                    setBuildSelection(null)
                    setPage("build")
                  }}
                >
                  Build Your Pizza
                </button>
                <Button
                  className="manrope-400 bg-yellow-600 px-5 py-7 text-2xl font-bold text-background hover:bg-yellow-600/80"
                  onClick={() => setPage("cart")}
                >
                  <span className="relative mr-2 flex items-center justify-center">
                    <ShoppingCart className="h-7! w-7!" />

                    {totalItems > 0 && (
                      <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-background px-1 text-xs font-bold text-foreground">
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
      </div>

      {/* About Section */}
      <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-3">
        {/* Our Story */}
        <Card className="flex max-h-[40dvh] flex-col items-center gap-4 p-5 text-center shadow-card">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-100">
            <BookOpen size={38} className="text-orange-700" />
          </div>

          <h2 className="text-2xl font-semibold">Our story</h2>

          <p className="text-lg">
            At Pizzeria, your pizza is yours to create. Choose from our
            selection of fresh ingredients, pick your favorite toppings, and
            build a pizza that is made just the way you like it. Whether you
            stick with a classic or create something completely your own, every
            pizza is made fresh and with care.
          </p>
        </Card>

        {/* Fresh Ingredients */}
        <Card className="flex max-h-[40dvh] flex-col items-center gap-4 p-5 text-center shadow-card">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <Salad size={38} className="text-green-800" />
          </div>

          <h2 className="text-2xl font-semibold">Ingredients</h2>

          <p className="text-lg">
            We believe great pizza starts with great ingredients. That's why we
            use fresh vegetables, quality toppings, flavorful sauces, and
            carefully selected ingredients to make every bite fresh, delicious,
            and satisfying.
          </p>
        </Card>

        {/* Our Chefs */}
        <Card className="flex max-h-[40dvh] flex-col items-center gap-4 p-5 text-center shadow-card">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">
            <ChefHat size={38} className="text-blue-950" />
          </div>

          <h2 className="text-2xl font-semibold">Our chefs</h2>

          <p className="text-lg">
            Our chefs know that great pizza shouldn't keep you waiting. With
            speed, skill, and a little culinary magic, they turn your choices
            into fresh, delicious pizzas and get every order ready within 45
            minutes.
          </p>
        </Card>
      </div>
    </div>
  )
}

export default Home
