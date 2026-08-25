import { Check } from "lucide-react"

import type { Ingredient } from "@/types/ingredient"

interface IngredientItemProps {
  ingredient: Ingredient
  checked: boolean
  onToggle: () => void
  disabled?: boolean
}

function IngredientItem({
  ingredient,
  checked,
  onToggle,
  disabled,
}: IngredientItemProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onToggle}
      disabled={disabled}
      className="flex w-full items-center gap-4 px-5 py-3 text-left transition-colors hover:bg-muted/50"
    >
      <img
        src={ingredient.image}
        alt={ingredient.name}
        className="size-12 shrink-0 rounded-lg object-cover ring-1 ring-foreground/10"
      />

      <span className="min-w-0 flex-1 truncate text-sm font-medium">
        {ingredient.name}
      </span>

      <span className="text-sm text-muted-foreground">
        ₹{ingredient.price.toLocaleString("en-IN")}
      </span>

      <span
        aria-hidden
        className={`flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
          checked
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-background"
        }`}
      >
        {checked && <Check className="size-3.5" />}
      </span>
    </button>
  )
}

export default IngredientItem
