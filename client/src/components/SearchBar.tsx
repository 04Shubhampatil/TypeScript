import React from "react";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import TextField from "@mui/material/TextField";
import Autocomplete, { createFilterOptions } from "@mui/material/Autocomplete";
const SearchBar = () => {
  interface FilmOptionType {
    title: string;
    author: string;
  }
  const top10Books: FilmOptionType[] = [
    { title: "DSA Book", author: "Narasimha Karumanchi" },
    { title: "Clean Code", author: "Robert C. Martin" },
    { title: "Introduction to Algorithms", author: "Thomas H. Cormen" },
    { title: "You Don’t Know JS", author: "Kyle Simpson" },
    {
      title: "Cracking the Coding Interview",
      author: "Gayle Laakmann McDowell",
    },
    { title: "The Pragmatic Programmer", author: "Andrew Hunt" },
    { title: "Design Patterns", author: "Erich Gamma" },
    { title: "Effective Java", author: "Joshua Bloch" },
    { title: "JavaScript: The Good Parts", author: "Douglas Crockford" },
    { title: "Head First Design Patterns", author: "Eric Freeman" },
  ];
  const filterOptions = createFilterOptions({
    matchFrom: "start",
    stringify: (option: FilmOptionType) => option.title,
  });
  return (
    <div style={{ width: 350, display: "flex" }}>
      <Autocomplete
        options={top10Books}
        getOptionLabel={(option) => option.title}
        filterOptions={filterOptions}
        fullWidth
        size="small"
        sx={{
          "& .MuiOutlinedInput-root": {
            borderTopRightRadius: 0,
            borderBottomRightRadius: 0,
            transition: "all 0.2s ease-in-out",
            "&:hover": {
              borderColor: "#d44826",
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#d44826",
              },
            },
            "&.Mui-focused": {
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#d44826",
                borderWidth: 2,
              },
            },
          },
          "& .MuiInputLabel-root": {
            color: "rgba(0, 0, 0, 0.6)",
            fontWeight: 500,
          },
        }}
        renderInput={(params) => (
          <TextField {...params} label="Custom filter" />
        )}
      />
      <Button
        variant="contained"
        sx={{
          backgroundColor: "#d44826",
          borderTopLeftRadius: 0,
          borderBottomLeftRadius: 0,
          minWidth: "auto",
          padding: "6px 12px",
        }}
      >
        <SearchIcon />
      </Button>
    </div>
  );
};

export default SearchBar;
