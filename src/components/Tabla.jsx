import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

import React, { useState, useEffect } from 'react';
import axios from 'axios'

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

export default function CustomizedTables() {
  const [people, setPeople] = useState([]);
  
  useEffect(() => {
          axios.get('https://jsonplaceholder.typicode.com/users', 
              {
                  headers:  {
                      "Cache-Control": "no-cache",
                      "Content-Type": "application/x-www-form-urlencoded",
                      "Access-Control-Allow-Origin": "*",
                      "Access-Control-Allow-Methods": "GET,POST,OPTIONS,DELETE,PUT"
                  }
              }
              ).then((res) => {
                  setPeople(res.data);
              },[])
      });

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>Name </StyledTableCell>
            <StyledTableCell align="right">Username</StyledTableCell>
            <StyledTableCell align="right">Email&nbsp;</StyledTableCell>
            <StyledTableCell align="right">Address&nbsp;</StyledTableCell>
            <StyledTableCell align="right">Geo&nbsp;</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {people.map((person) => (
            <StyledTableRow key={person.id}>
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
  );
}
