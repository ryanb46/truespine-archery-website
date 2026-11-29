import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { ProductArt } from '@/components/ProductArt'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { formatPrice, type Product } from '@/data/products'

/** A product tile. The whole card links to the product's page. */
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/shop/${product.id}`}
      className="group focus-visible:ring-ring/50 block h-full rounded-xl focus-visible:ring-[3px] focus-visible:outline-none"
      aria-label={`${product.name}, ${formatPrice(product)}`}
    >
      <Card className="hover-lift h-full gap-4 overflow-hidden pt-0">
        <div className="bg-secondary aspect-[16/9] overflow-hidden">
          <ProductArt product={product} />
        </div>
        <CardHeader className="gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{product.category}</Badge>
            {product.highlight && <Badge variant="accent">{product.highlight}</Badge>}
          </div>
          <CardTitle className="font-display group-hover:text-highlight text-lg transition-colors">
            {product.name}
          </CardTitle>
          <CardDescription>{product.summary}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1" />
        <CardFooter className="flex items-center justify-between gap-2">
          <p className="text-primary font-semibold">
            {formatPrice(product)} <span className="text-muted-foreground text-sm font-normal">{product.unit}</span>
          </p>
          <span className="text-primary inline-flex items-center gap-1 text-sm font-semibold">
            View <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </CardFooter>
      </Card>
    </Link>
  )
}
