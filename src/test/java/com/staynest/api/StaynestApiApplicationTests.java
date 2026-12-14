package com.staynest.api;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = {
    "JWT_SECRET=VGhpc0lzQVN0YXluZXN0VGVzdFNlY3JldEtleUZvclRlc3RzMTIzNDU2Nzg5MA=="
})
class StaynestApiApplicationTests {

    @Test
    void contextLoads() {
    }
}