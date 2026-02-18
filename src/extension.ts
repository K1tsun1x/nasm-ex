import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    // ASM instructions
    const instructions = [
        "aaa", "aad", "aam", "aas", "adc", "add", "and", "call", "cbw", "clc",
        "cld", "cli", "cmc", "cmp", "cmpsb", "cmpsw", "cwd", "daa", "das",
        "dec", "div", "esc", "hlt", "idiv", "imul", "in", "inc", "int", "into",
        "iret", "ja", "jae", "jb", "jbe", "jc", "je", "jg", "jge", "jl", "jle",
        "jna", "jnae", "jnb", "jnbe", "jnc", "jne", "jng", "jnge", "jnl",
        "jnle", "jno", "jnp", "jns", "jnz", "jo", "jp", "jpe", "jpo", "js",
        "jz", "jcxz", "jmp", "lahf", "lds", "lea", "les", "lock", "lodsb",
        "lodsw", "loop", "loope", "loopne", "loopnz", "loopz", "mov", "movsb",
        "movsw", "mul", "neg", "nop", "not", "or", "out", "pop", "popf",
        "push", "pushf", "rcl", "rcr", "rep", "repe", "repne", "repnz",
        "repz", "ret", "retn", "retf", "rol", "ror", "sahf", "sal", "sar",
        "sbb", "scasb", "scasw", "shl", "shr", "stc", "std", "sti", "stosb",
        "stosw", "sub", "test", "wait", "xchg", "xlat", "xor",

        // Added with 80186/80188
        "pusha", "popa", "bound", "push", "iimul", "insb", "insw", "outsb",
        "outsw", "enter", "leave",

        // Added with 80286
        "lgdt", "lidt", "lmsw", "clts", "lldt", "ltr", "sgdt", "sidt",
        "smsw", "sldt", "str", "arpl", "lar", "lsl", "verr", "verw",
        "loadall", "storeall",

        // Added with 80386
        "lodsd", "stosd", "movsd", "cmpsd", "scasd", "insd", "outsd", "cwde",
        "cdq", "jecxz", "pushad", "popad", "pushfd", "popfd", "iretd", "bt",
        "bts", "btr", "btc", "bsf", "shld", "shrd", "movzx", "movsx", "seta",
        "setae", "setb", "setbe", "setc", "sete", "setg", "setge", "setl",
        "setle", "setna", "setnae", "setnb", "setnbe", "setnc", "setne", "setng",
        "setnge", "setnl", "setnle", "setno", "setnp", "setns", "setnz", "seto",
        "setp", "setpe", "setpo", "sets", "setz", "setcxz", "lfs", "lgs", "lss",
        "icebp", "int01", "int1", "umov", "xbts", "ibts", "loadalld", "loadall386",
        
        // Added with 80486
        "bswap", "cmpxchg", "xadd", "invlpg", "wbinvd", "invd",

        // Added in P5/P6-class processors
        "rdmsr", "wrmsr", "rsm", "cpuid", "cmpxchg8b", "rdtsc", "rdpmc", "cmova",
        "cmovae", "cmovb", "cmovbe", "cmovc", "cmove", "cmovg", "cmovge", "cmovl",
        "cmovle", "cmovna", "cmovnae", "cmovnb", "cmovnbe", "cmovnc", "cmovne",
        "cmovng", "cmovnge", "cmovnl", "cmovnle", "cmovno", "cmovnp", "cmovns",
        "cmovnz", "cmovo", "cmovp", "cmovpe", "cmovpo", "cmovs", "cmovz", "cmovcxz",
        "nopl", "ud2", "ud2a", "ud1", "ud2b", "oio", "ud0", "syscall", "sysret",
        "sysenter", "sysexit",

        // Added with x86-64
        "cdqe", "cqo", "cmpsq", "cmpxchg16b", "iretq", "jrcxz", "lodsq", "movsxd",
        "movsq", "popfq", "pushfq", "scasq", "stosq", "swapgs", "udb",

        // Bit manipulation extensions
        "popcnt", "lzcnt", "tzcnt", "andn", "bextr", "blsi", "blsmsk", "blsr",
        "bzhi", "mulx", "pdep", "pext", "rorx", "sarx", "shrx", "shlx",

        // Added with Intel TSX
        "xbegin", "xabort", "xend", "xtest", "xacquire", "xrelease", "xsusldtrk",
        "xresldtrk",
        
        // Added with Intel CET
        "incsspd", "incsspq", "rdsspd", "rdsspq", "saveprevssp",
        "rstorssp", "wrssd", "wrssq", "wrussd", "wrussq", "setssbsy", "clrssbsy",
        "endbr32", "endbr64", "notrack",

        // Added with XSAVE
        "xsave", "xsave64", "xrstor", "xrstor64", "xgetbv", "xsetbv", "xsaveopt",
        "xsaveopt64", "xsavec", "xsavec64", "xsaves", "xsaves64", "xrstors",
        "xrstors64",

        // Added with other cross-vendor extensions
        "sfence", "lfence", "mfence", "pause", "monitor", "mwait", "rdtscp",
        "crc32", "movbe", "invpcid", "adcx", "adox", "clac", "stac", "rdpid",
        // ...

        // Original 8087
        "finit", "fninit", "fldcw", "fstcw", "fnstcw", "fstsw", "fnstsw",
        "fclex", "fnclex", "fldenv", "fstenv", "fnstenv", "fsave", "fnsave",
        "frstor", "feni", "fneni", "fdisi", "fndisi", "fld", "fst", "fstp",
        "fldz", "fld1", "fldpi", "fldl2t", "fldl2e", "fldlg2", "fldln2", "fxch",
        "fild", "fist", "fistp", "fbld", "fbstp", "fadd", "fmul", "fsub", "fsubr",
        "fdiv", "fdivr", "fcom", "faddp", "fmulp", "fsubp", "fsubrp", "fdivp",
        "fdivrp", "fcomp", "fcompp", "fiadd", "fimul", "fisub", "fisubr", "fidiv",
        "fidivr", "ficom", "ficomp", "fchs", "fabs", "ftst", "fxam", "fxtract",
        "fprem", "fsqrt", "frndint", "fscale", "f2xm1", "fyl2x", "fptan", "fpatan",
        "fyl2xp1", "fnop", "fdecstp", "fincstp", "ffree", "wait", "fwait", "fstpnce",
        "ffreep",

        // x87 instructions added in later processors
        // 80287
        "fnsetpm", "fnstsw",
        // 80387
        "fucom", "fucomp", "fucompp", "fprem1", "fsincos", "fsin", "fcos",
        "fcmovb", "fcmove", "fcmovbe", "fcmovu", "fcmovnb", "fcmovne", "fcmovnbe",
        "fcmovnu", "fcomi", "fcomip", "fucomi", "fucomip",

        // x87 Non-Waiting Instructions added in Pentium II, AMD K7 and SSE
        "fxsave", "fxrstor", "fisttp"
    ];

    // ASM registers
    const registers = [
        "al", "cl", "dl", "bl", "ah", "ch", "dh", "bh", "ax", "cx", "dx", "bx",
        "sp", "bp", "si", "di", "ip", "eax", "ecx", "edx", "ebx", "esp", "ebp",
        "esi", "edi", "eip", "rax", "rcx", "rdx", "rbx", "rsp", "rbp", "rsi", "rdi",
        "rip", "cs", "ds", "es", "fs", "gs", "ss", "st0", "st1", "st2", "st3", "st4",
        "st5", "st6", "st7", "mm0", "mm1", "mm2", "mm3", "mm4", "mm5", "mm6", "mm7",
        "xmm0", "xmm1", "xmm2", "xmm3", "xmm4", "xmm5", "xmm6", "xmm7", "xmm8",
        "xmm9", "xmm10", "xmm11", "xmm12", "xmm13", "xmm14", "xmm15", "ymm0",
        "ymm1", "ymm2", "ymm3", "ymm4", "ymm5", "ymm6", "ymm7", "ymm8", "ymm9", "ymm10",
        "ymm11", "ymm12", "ymm13", "ymm14", "ymm15", "zmm0", "zmm1", "zmm2", "zmm3",
        "zmm4", "zmm5", "zmm6", "zmm7", "zmm8", "zmm9", "zmm10", "zmm11", "zmm12",
        "zmm13", "zmm14", "zmm15", "zmm16", "zmm17", "zmm18", "zmm19", "zmm20", "zmm21",
        "zmm22", "zmm23", "zmm24", "zmm25", "zmm26", "zmm27", "zmm28", "zmm29", "zmm30",
        "zmm31"
    ];

    // NASM keywords
    const keywords = [
        "section", "segment", "bits", "org", "global", "extern", "equ", "istruc", "struc", "endstruc",
        "proc", "endproc", "times", "db", "dw", "dd", "dq", "dt", "do", "dy", "dz", "resb", "resw",
        "resd", "resq", "at"
    ];

    // NASM directives
    const directives = [
        "%macro", "%endmacro", "%define", "%assign", "%if", "%ifn", "%ifdef", "%ifndef", "%else",
        "%elif", "%endif", "%include", "%is", "%ifmacro", "%ifdefalias", "%ifctx", "%ifid",
        "%ifidni", "%ifnum", "%ifstr", "%iftoken", "%ifempty", "%ifdirective","%ifusable",
        "%ifusing", "%iffile", "%ifenv", "%repl", "%rep", "%pathsearch", "%depend","%use",
        "%push", "%pop", "%arg", "%stacksize", "%local", "%error", "%warning", "%fatal",
        "%note", "%pragma", "%line", "%clear"
    ];

    function createCompletionItemsI(words: string[], kind: vscode.CompletionItemKind) {
        return words.map(word => {
            const item = new vscode.CompletionItem(word, kind);
            item.insertText = new vscode.SnippetString(word);
            item.filterText = word.toLowerCase();
            return item;
        });
    }

    const keywordItems = createCompletionItemsI(keywords, vscode.CompletionItemKind.Keyword);
    const instructionItems = createCompletionItemsI(instructions, vscode.CompletionItemKind.Keyword);
    const registerItems = createCompletionItemsI(registers, vscode.CompletionItemKind.Variable);
    const directiveItems = directives.map(directive => {
        directive = directive.toLowerCase();
        const item = new vscode.CompletionItem(directive, vscode.CompletionItemKind.Keyword);
        item.insertText = new vscode.SnippetString(directive);
        item.filterText = directive;
        return item;
    });

    const output = vscode.window.createOutputChannel("NASM Extension");
    // CompletionProvider
    const provider = vscode.languages.registerCompletionItemProvider(
        'nasm', { provideCompletionItems(document, position, _token) {
            const line = document.lineAt(position).text;
            const textBeforeCursor = line.substring(0, position.character);
            const match = textBeforeCursor.match(/%[a-zA-Z_]*$/);

            output.appendLine("Line: " + line);
            output.appendLine("TBC: " + textBeforeCursor);
            if (match) {
                output.appendLine("YES");
                const start = position.character - match[0].length;
                const range = new vscode.Range(position.line, start, position.line, position.character);
                return directiveItems.map(item => {
                    const newItem = new vscode.CompletionItem(item.label, item.kind);
                    newItem.insertText = item.label;
                    newItem.range = range;
                    return newItem;
                });
            }

            output.appendLine("NO");
            return [...keywordItems, ...instructionItems, ...registerItems];
        }}, '%', ...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
    );

    context.subscriptions.push(provider);

    // HoverProvider
    vscode.languages.registerHoverProvider('nasm', {
        provideHover(document, position, _token) {
            const range = document.getWordRangeAtPosition(position, /%?[a-zA-Z_][a-zA-Z0-9_]*/);
            if (!range) return;

            const word = document.getText(range).toLowerCase();
            const item = [...keywordItems, ...instructionItems, ...registerItems, ...directiveItems].find(i => i.label.toLowerCase() === word);
            if (item) return new vscode.Hover(item.documentation || item.detail || word);
            return undefined;
        }
    });
}

export function deactivate() {}
