import { Card, CardContent, CardMedia, Typography, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import addToCart from "../redux/slice/CartSlice"



const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <Card>
      <CardMedia component="img" height="200" image={product.image} />
      <CardContent>
        <Typography variant="h6">{product.title}</Typography>
        <Typography>₹ {product.price}</Typography>
        <Typography>⭐ {product.rating.rate}</Typography>

        <Button
          fullWidth
          variant="contained"
          onClick={() => dispatch(addToCart(product))}
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
