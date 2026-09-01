let retry = 0;
do {
    console.log("Attempting to connect...", retry);
    retry++;
} while (retry < 5);

// This do-while loop will execute the block of code at least once, and then continue to execute it as long as the condition (retry < 5) is true. It will print "Attempting to connect..." followed by the current retry count, from 0 to 4.