import { Slider, Select, MenuItem, Box } from "@mui/material";

const Filters = ({ price, setPrice, rating, setRating, sort, setSort }) => {
  return (
    <Box sx={{ mb: 3 }}>
      <Slider
        value={price}
        onChange={(e, val) => setPrice(val)}
        min={0}
        max={1000}
        valueLabelDisplay="auto"
      />

      <Select value={rating} onChange={e => setRating(e.target.value)}>
        <MenuItem value={0}>All Ratings</MenuItem>
        <MenuItem value={3}>3+ Stars</MenuItem>
        <MenuItem value={4}>4+ Stars</MenuItem>
      </Select>

      <Select value={sort} onChange={e => setSort(e.target.value)}>
        <MenuItem value="">None</MenuItem>
        <MenuItem value="price">Sort by Price</MenuItem>
        <MenuItem value="name">Sort by Name</MenuItem>
      </Select>
    </Box>
  );
};

export default Filters;
