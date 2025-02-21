package com.example.demo.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.Account;
import com.example.demo.Repository.AccountRepository;

@Service
public class AccountService {
	
	 @Autowired
	    private AccountRepository accountRepository;

	    // Create a new account
	    public Account createAccount(Account account) {
	        return accountRepository.save(account);
	    }

	    // Deposit money into an account
	    public Account deposit(Long accountId, double amount) {
	        Account account = accountRepository.findById(accountId)
	                .orElseThrow(() -> new RuntimeException("Account not found"));
	        account.setBalance(account.getBalance() + amount);
	        return accountRepository.save(account);
	    }

	    // Withdraw money from an account
	    public Account withdraw(Long accountId, double amount) {
	        Account account = accountRepository.findById(accountId)
	                .orElseThrow(() -> new RuntimeException("Account not found"));
	        if (account.getBalance() < amount) {
	            throw new RuntimeException("Insufficient balance");
	        }
	        account.setBalance(account.getBalance() - amount);
	        return accountRepository.save(account);
	    }
	}
