
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/slice/ProductSlice";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filter"

import { Container, Grid } from "@mui/material";

const Home = () => {
  const dispatch = useDispatch();
  const { items, isLoading } = useSelector(state => state.products);

  const [price, setPrice] = useState([0, 1000]);
  const [rating, setRating] = useState(0);
  const [sort, setSort] = useState("");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = items
    .filter(p => p.price >= price[0] && p.price <= price[1])
    .filter(p => p.rating.rate >= rating)
    .sort((a, b) => {
      if (sort === "price") return a.price - b.price;
      if (sort === "name") return a.title.localeCompare(b.title);
      return 0;
    });

  if (isLoading) return <h2>Loading...</h2>;

  return (
    <Container>
      <Filters
        price={price}
        setPrice={setPrice}
        rating={rating}
        setRating={setRating}
        sort={sort}
        setSort={setSort}
      />

      <Grid container spacing={3}>
        {filteredProducts.map(product => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Home;
