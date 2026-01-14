import {
  Table, TableBody, TableCell, TableHead,
  TableRow, TextField, Button
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, updateQuantity } from "../redux/slice/CartSlice";

const Cart = () => {
  const { items } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Product</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Qty</TableCell>
            <TableCell>Total</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {items.map(item => (
            <TableRow key={item.id}>
              <TableCell>{item.title}</TableCell>
              <TableCell>₹{item.price}</TableCell>
              <TableCell>
                <TextField
                  size="small"
                  type="number"
                  value={item.quantity}
                  onChange={e =>
                    dispatch(updateQuantity({
                      id: item.id,
                      quantity: Number(e.target.value),
                    }))
                  }
                />
              </TableCell>
              <TableCell>₹{item.price * item.quantity}</TableCell>
              <TableCell>
                <Button
                  color="error"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <h2>Total Price: ₹ {total.toFixed(2)}</h2>
    </>
  );
};

export default Cart;
