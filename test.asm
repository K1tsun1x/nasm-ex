bits 16
org 0x7c00

%define STACK_TOP	0x1000

struc mbr_partition_table_entry_t
    .flags:         resb 1
    .start_head:    resb 1
    .start_sec_cyl: resw 1
    .sys_id:        resb 1
    .end_head:      resb 1
    .end_sec_cyl:   resw 1
    .addr:          resd 1
    .len:           resd 1
endstruc

BEGIN:
    cli
    jmp 0:_start
_start:
    xor ax, ax
    mov ds, ax
    mov es, ax
    mov fs, ax
    mov gs, ax
    mov ss, ax
    mov sp, STACK_TOP
    mov bp, STACK_TOP
    cld
    sti

    ; set video mode (text, 80x25, 16 colors)
    mov ax, 0x0003
    int 0x10

    cli
    hlt
    jmp $

times 446 - $ + $$ db 0
mbr_partition_table:
    .first: istruc mbr_partition_table_entry_t
        at mbr_partition_table_entry_t.flags            db 0x80
        at mbr_partition_table_entry_t.start_head       db 0
        at mbr_partition_table_entry_t.start_sec_cyl    dw 0x0001
        at mbr_partition_table_entry_t.sys_id           db 0x7f
        at mbr_partition_table_entry_t.end_head         db 0
        at mbr_partition_table_entry_t.end_sec_cyl      dw 0x0001
        at mbr_partition_table_entry_t.addr             dd 0
        at mbr_partition_table_entry_t.len              dd 1
    endstruc
    .second: times 16 db 0
    .third: times 16 db 0
    .fourth: times 16 db 0
times 510 - $ + $$ db 0
dw 0xaa55
END: