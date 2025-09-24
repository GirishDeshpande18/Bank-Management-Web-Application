package com.example.demo.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Service.TransactionService;

@CrossOrigin(origins = "http://127.0.0.1:9094")  // ✅ CORS fix
@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @PostMapping("/transfer")
    public void transfer(@RequestParam Long fromAccountId, 
                         @RequestParam Long toAccountId, 
                         @RequestParam double amount) {
        transactionService.transfer(fromAccountId, toAccountId, amount);
    }
}
