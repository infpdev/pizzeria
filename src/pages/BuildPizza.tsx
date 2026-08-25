import IngredientItem from "@/components/IngredientItem"
import { VegBadge } from "@/components/PizzaCard"
import PizzaCard from "@/components/PizzaCard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { useLoadingSpinner } from "@/context/LoadingSpinnerContext"
import { useCart } from "@/hooks/useCart"
import { getIngredients } from "@/services/ingredientService"
import type { Ingredient } from "@/types/ingredient"
import type { Pizza } from "@/types/pizza"
import { Minus, Plus, ShoppingCart, X } from "lucide-react"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`

function BuildPizza({
  pizzas,
  buildSelection,
  setTitle,
  setSubText,
}: {
  pizzas: Pizza[]
  buildSelection: Pizza | null
  setTitle: (title: string) => void
  setSubText: (subText: string) => void
}) {
  const { showSpinner, hideSpinner, showLoader, showTransitionSpinner } =
    useLoadingSpinner()
  const showPage = !showLoader

  const { addToCart } = useCart()

  const navigate = useNavigate()

  const [initialLoad, setInitialLoad] = useState(true)

  const [ingredients, setIngredients] = useState<Ingredient[]>([])
  const [loadingIngredients, setLoadingIngredients] = useState(true)

  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(
    buildSelection
  )
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)
  const [addingToCart, setAddingToCart] = useState(false)

  useEffect(() => {
    const fetchIngredients = async () => {
      try {
        const data = await getIngredients()
        setIngredients(data)
      } catch (error) {
        console.error("Error fetching ingredients:", error)
      } finally {
        setLoadingIngredients(false)
      }
    }

    fetchIngredients()
  }, [])

  useEffect(() => {
    const initialLoadFunc = () => {
      if (loadingIngredients) {
        showSpinner()
      } else {
        hideSpinner()
        setInitialLoad(false)
      }
    }
    if (initialLoad) initialLoadFunc()
  }, [loadingIngredients, showSpinner, hideSpinner, initialLoad])

  useEffect(() => {
    document.querySelector("main")?.scrollTo({ top: 0 })
  }, [selectedPizza])

  useEffect(() => {
    setTitle("Build Your Pizza")
  }, [setTitle])

  useEffect(() => {
    setSubText(
      selectedPizza
        ? "Customize your pizza"
        : "Select a pizza to start building"
    )
  }, [selectedPizza, setSubText])

  const selectPizza = (pizza: Pizza) => {
    showSpinner()

    setTimeout(() => {
      setSelectedPizza(pizza)
      setSelectedIds([])
      setQuantity(1)
      setAddedToCart(false)
      hideSpinner()
    }, 500)
  }

  const buildAnother = () => {
    showSpinner()
    setTimeout(() => {
      setSelectedIds([])
      setQuantity(1)
      setAddedToCart(false)
      setSelectedPizza(null)
      hideSpinner()
    }, 500)
  }

  const handleAddToCart = async () => {
    if (!selectedPizza) return

    try {
      setAddingToCart(true)
      await addToCart(selectedPizza._id, quantity, selectedIds)
      setAddedToCart(true)
    } catch (error) {
      console.error("Failed to add built pizza to cart:", error)
    } finally {
      setAddingToCart(false)
    }
  }

  const goToCart = () => {
    showTransitionSpinner()
    setTimeout(() => navigate("/cart"), 250)
  }

  const toggleIngredient = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  const selectedIngredients = ingredients.filter((ingredient) =>
    selectedIds.includes(ingredient._id)
  )

  const ingredientsTotal = selectedIngredients.reduce(
    (sum, ingredient) => sum + ingredient.price,
    0
  )

  const perPizzaPrice = (selectedPizza?.price ?? 0) + ingredientsTotal
  const total = perPizzaPrice * quantity

  return (
    <>
      {showPage && (
        <div className="flex min-h-full flex-col items-center p-5 pt-8">
          {!selectedPizza ? (
            <>
              <div className="mt-8 grid w-full max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {pizzas.map((pizza) => (
                  <PizzaCard
                    key={pizza._id}
                    pizza={pizza}
                    onSelect={selectPizza}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="flex w-full max-w-6xl flex-col gap-8 lg:flex-row">
              {/* Ingredients picker */}
              <section
                className={`min-w-0 flex-1 ${addedToCart ? "pointer-events-none" : ""}`}
              >
                <h2 className="text-2xl font-semibold">
                  Choose your ingredients
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Pick as many as you like
                </p>

                <div className="mt-4 max-h-[55dvh] divide-y overflow-y-auto rounded-xl bg-card ring-1 ring-foreground/10 lg:max-h-[calc(100dvh-16rem)]">
                  {ingredients.map((ingredient) => (
                    <IngredientItem
                      disabled={addingToCart || addedToCart}
                      key={ingredient._id}
                      ingredient={ingredient}
                      checked={selectedIds.includes(ingredient._id)}
                      onToggle={() => toggleIngredient(ingredient._id)}
                    />
                  ))}
                </div>
              </section>

              {/* Live summary */}
              <aside className="w-full shrink-0 self-start lg:w-88">
                <Card
                  className={`shadow-card transition-[filter] duration-300 ${
                    addedToCart ? "brightness-70" : ""
                  }`}
                >
                  <img
                    src={selectedPizza.image}
                    alt={selectedPizza.name}
                    className="h-52 w-full object-cover"
                  />

                  <CardContent className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="text-lg font-semibold">
                        {selectedPizza.name}
                      </h2>

                      <div className="flex items-center gap-2">
                        <VegBadge isVeg={selectedPizza.isVeg} />
                        <span className="text-lg font-bold text-primary">
                          {formatPrice(selectedPizza.price)}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground">
                      {selectedPizza.description}
                    </p>

                    {selectedIngredients.length > 0 ? (
                      <ul className="divide-y rounded-lg border">
                        {selectedIngredients.map((ingredient) => (
                          <li
                            key={ingredient._id}
                            className="flex items-center justify-between gap-2 py-2 pr-1.5 pl-3 text-sm"
                          >
                            <span className="min-w-0 flex-1 truncate">
                              {ingredient.name}
                            </span>

                            <span className="text-muted-foreground">
                              +{formatPrice(ingredient.price)}
                            </span>

                            {!addedToCart && (
                              <Button
                                variant="ghost"
                                size="icon-xs"
                                aria-label={`Remove ${ingredient.name}`}
                                onClick={() => toggleIngredient(ingredient._id)}
                              >
                                <X />
                              </Button>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        No ingredients added yet
                      </p>
                    )}

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        Ingredients total
                      </span>
                      <span>{formatPrice(ingredientsTotal)}</span>
                    </div>

                    {quantity > 1 && (
                      <div className="flex items-center justify-between text-sm">
                        <p className="text-muted-foreground">Per pizza</p>
                        <p>{formatPrice(perPizzaPrice)}</p>
                      </div>
                    )}
                  </CardContent>

                  <CardFooter className="justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="text-base font-bold text-primary">
                      {formatPrice(total)}
                    </span>
                  </CardFooter>
                </Card>

                <div className="mt-3 flex flex-col gap-2">
                  {!addedToCart && (
                    <div className="flex items-center justify-between rounded-lg border bg-background p-2">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Decrease quantity"
                        disabled={quantity === 1}
                        onClick={() => setQuantity((q) => q - 1)}
                      >
                        <Minus />
                      </Button>

                      <span className="min-w-6 text-center text-base font-semibold">
                        {quantity}
                      </span>

                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Increase quantity"
                        onClick={() => setQuantity((q) => q + 1)}
                      >
                        <Plus />
                      </Button>
                    </div>
                  )}

                  {addedToCart ? (
                    <>
                      <p className="text-center text-sm font-medium text-green-600 dark:text-green-500">
                        Added to cart!
                      </p>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          className="flex-1 p-6"
                          onClick={buildAnother}
                        >
                          <Plus />
                          Build More Pizzas
                        </Button>

                        <Button className="flex-1 p-6" onClick={goToCart}>
                          <ShoppingCart />
                          Cart
                        </Button>
                      </div>
                    </>
                  ) : (
                    <Button
                      size="lg"
                      disabled={addingToCart}
                      onClick={handleAddToCart}
                      className="p-6"
                    >
                      <ShoppingCart />
                      Add to Cart
                    </Button>
                  )}
                </div>
              </aside>
            </div>
          )}
        </div>
      )}
    </>
  )
}

export default BuildPizza
