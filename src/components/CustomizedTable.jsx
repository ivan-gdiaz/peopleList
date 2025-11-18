import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import TableSortLabel from '@mui/material/TableSortLabel';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import SearchIcon from '@mui/icons-material/Search';
import InputAdornment from '@mui/material/InputAdornment';

import React, { useState, useMemo } from 'react';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

export default function CustomizedTable({ people }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [orderBy, setOrderBy] = useState('');
  const [order, setOrder] = useState('asc');

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const filteredAndSortedPeople = useMemo(() => {
    // Filtrar
    let filtered = people.filter((person) => {
      const searchLower = searchTerm.toLowerCase();
      return (
        person.name?.toLowerCase().includes(searchLower) ||
        person.username?.toLowerCase().includes(searchLower) ||
        person.email?.toLowerCase().includes(searchLower) ||
        person.address?.street?.toLowerCase().includes(searchLower) ||
        person.id?.toString().includes(searchLower)
      );
    });

    // Ordenar
    if (orderBy) {
      filtered = [...filtered].sort((a, b) => {
        let aValue, bValue;
        
        if (orderBy === 'address') {
          aValue = a.address?.street || '';
          bValue = b.address?.street || '';
        } else if (orderBy === 'geo') {
          aValue = a.address?.geo?.lat || '';
          bValue = b.address?.geo?.lat || '';
        } else {
          aValue = a[orderBy] || '';
          bValue = b[orderBy] || '';
        }

        if (typeof aValue === 'string') {
          return order === 'asc' 
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        } else {
          return order === 'asc' 
            ? aValue - bValue
            : bValue - aValue;
        }
      });
    }

    return filtered;
  }, [people, searchTerm, orderBy, order]);

  return (
    <Paper elevation={3} sx={{ p: 2 }}>
      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search by name, username, email, address or ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Box>
      <TableContainer>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell>
                <TableSortLabel
                  active={orderBy === 'id'}
                  direction={orderBy === 'id' ? order : 'asc'}
                  onClick={() => handleRequestSort('id')}
                  sx={{ color: 'white !important', '&:hover': { color: 'white !important' }, '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                >
                  ID
                </TableSortLabel>
              </StyledTableCell>
              <StyledTableCell align="right">
                <TableSortLabel
                  active={orderBy === 'name'}
                  direction={orderBy === 'name' ? order : 'asc'}
                  onClick={() => handleRequestSort('name')}
                  sx={{ color: 'white !important', '&:hover': { color: 'white !important' }, '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                >
                  Name
                </TableSortLabel>
              </StyledTableCell>
              <StyledTableCell align="right">
                <TableSortLabel
                  active={orderBy === 'username'}
                  direction={orderBy === 'username' ? order : 'asc'}
                  onClick={() => handleRequestSort('username')}
                  sx={{ color: 'white !important', '&:hover': { color: 'white !important' }, '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                >
                  Username
                </TableSortLabel>
              </StyledTableCell>
              <StyledTableCell align="right">
                <TableSortLabel
                  active={orderBy === 'email'}
                  direction={orderBy === 'email' ? order : 'asc'}
                  onClick={() => handleRequestSort('email')}
                  sx={{ color: 'white !important', '&:hover': { color: 'white !important' }, '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                >
                  Email
                </TableSortLabel>
              </StyledTableCell>
              <StyledTableCell align="right">
                <TableSortLabel
                  active={orderBy === 'address'}
                  direction={orderBy === 'address' ? order : 'asc'}
                  onClick={() => handleRequestSort('address')}
                  sx={{ color: 'white !important', '&:hover': { color: 'white !important' }, '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                >
                  Address
                </TableSortLabel>
              </StyledTableCell>
              <StyledTableCell align="right">
                <TableSortLabel
                  active={orderBy === 'geo'}
                  direction={orderBy === 'geo' ? order : 'asc'}
                  onClick={() => handleRequestSort('geo')}
                  sx={{ color: 'white !important', '&:hover': { color: 'white !important' }, '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                >
                  Geo
                </TableSortLabel>
              </StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredAndSortedPeople.map((person) => (
              <StyledTableRow key={person.id}>
                <StyledTableCell component="th" scope="row">{person.id}</StyledTableCell>
                <StyledTableCell align="right">{person.name}</StyledTableCell>
                <StyledTableCell align="right">{person.username}</StyledTableCell>
                <StyledTableCell align="right">{person.email}</StyledTableCell>
                <StyledTableCell align="right">{person.address.street}</StyledTableCell>
                <StyledTableCell align="right">{person.address.geo.lat}</StyledTableCell> 
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
