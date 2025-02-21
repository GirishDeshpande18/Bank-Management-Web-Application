package com.example.demo.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Service.TransactionService;

@RestController
@RequestMapping("/transactions")
public class TransactionController {
	
	 @Autowired
	    private TransactionService transactionService;

	    // Transfer funds between accounts
	    @PostMapping("/transfer")
	    public void transfer(@RequestParam Long fromAccountId, @RequestParam Long toAccountId, @RequestParam double amount) {
	        transactionService.transfer(fromAccountId, toAccountId, amount);
	    }

}
