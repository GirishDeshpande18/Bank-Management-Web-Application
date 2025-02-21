package com.example.demo.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Entity.Account;
import com.example.demo.Service.AccountService;

@RestController
@RequestMapping("/account")
public class AccountController {
	
	 @Autowired
	    private AccountService accountService;

	    // Create a new account
	    @PostMapping
	    public Account createAccount(@RequestBody Account account) {
	        return accountService.createAccount(account);
	    }

	    // Deposit money into an account
	    @PostMapping("/deposit/{accountId}")
	    public Account deposit(@PathVariable Long accountId, @RequestParam double amount) {
	        return accountService.deposit(accountId, amount);
	    }

	    // Withdraw money from an account
	    @PostMapping("/withdraw/{accountId}")
	    public Account withdraw(@PathVariable Long accountId, @RequestParam double amount) {
	        return accountService.withdraw(accountId, amount);
	    }

}
