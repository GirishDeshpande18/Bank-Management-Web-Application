package com.example.demo.Service;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.Account;
import com.example.demo.Entity.Transaction;
import com.example.demo.Repository.AccountRepository;
import com.example.demo.Repository.TransactionRepository;

@Service

public class TransactionService {
	
	 @Autowired
	    private AccountRepository accountRepository;

	    @Autowired
	    private TransactionRepository transactionRepository;

	    @Autowired
	    private AccountService accountService;

	    // Record a transaction
	    private void recordTransaction(Account account, String type, double amount) {
	        Transaction transaction = new Transaction();
	        transaction.setType(type);
	        transaction.setAmount(amount);
	        transaction.setTimestamp(LocalDateTime.now());
	        transaction.setAccount(account);
	        transactionRepository.save(transaction);
	    }

	    // Transfer funds between accounts
	    public void transfer(Long fromAccountId, Long toAccountId, double amount) {
	        Account fromAccount = accountRepository.findById(fromAccountId)
	                .orElseThrow(() -> new RuntimeException("Sender account not found"));
	        Account toAccount = accountRepository.findById(toAccountId)
	                .orElseThrow(() -> new RuntimeException("Receiver account not found"));

	        if (fromAccount.getBalance() < amount) {
	            throw new RuntimeException("Insufficient balance in sender account");
	        }

	        // Withdraw from sender account
	        fromAccount.setBalance(fromAccount.getBalance() - amount);
	        accountRepository.save(fromAccount);
	        recordTransaction(fromAccount, "TRANSFER_OUT", amount);

	        // Deposit into receiver account
	        toAccount.setBalance(toAccount.getBalance() + amount);
	        accountRepository.save(toAccount);
	        recordTransaction(toAccount, "TRANSFER_IN", amount);
	    }
	}
	


