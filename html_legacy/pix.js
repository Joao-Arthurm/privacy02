// ============================================
// PIX BR Code (EMV QR Code) Generator
// ============================================

class PixGenerator {
    static formatValue(id, value) {
        const len = value.length.toString().padStart(2, '0');
        return `${id}${len}${value}`;
    }

    static generatePayload(pixKey, amount, recipientName, city, txId = '***') {
        let payload = '';

        // 00 - Payload Format Indicator
        payload += this.formatValue('00', '01');

        // 01 - Point of Initiation Method (12 = dynamic)
        payload += this.formatValue('01', '12');

        // 26 - Merchant Account Information (PIX)
        let merchantAccount = '';
        merchantAccount += this.formatValue('00', 'br.gov.bcb.pix');
        merchantAccount += this.formatValue('01', pixKey);
        payload += this.formatValue('26', merchantAccount);

        // 52 - Merchant Category Code
        payload += this.formatValue('52', '0000');

        // 53 - Transaction Currency (986 = BRL)
        payload += this.formatValue('53', '986');

        // 54 - Transaction Amount
        if (amount > 0) {
            payload += this.formatValue('54', amount.toFixed(2));
        }

        // 58 - Country Code
        payload += this.formatValue('58', 'BR');

        // 59 - Merchant Name (max 25)
        const name = this.removeAccents(recipientName).substring(0, 25).toUpperCase();
        payload += this.formatValue('59', name);

        // 60 - Merchant City (max 15)
        const cityClean = this.removeAccents(city).substring(0, 15).toUpperCase();
        payload += this.formatValue('60', cityClean);

        // 62 - Additional Data Field
        const additionalData = this.formatValue('05', txId);
        payload += this.formatValue('62', additionalData);

        // 63 - CRC16 (placeholder before calculation)
        payload += '6304';

        // Calculate and append CRC16
        const crc = this.crc16(payload);
        payload += crc;

        return payload;
    }

    static crc16(str) {
        let crc = 0xFFFF;
        for (let i = 0; i < str.length; i++) {
            crc ^= str.charCodeAt(i) << 8;
            for (let j = 0; j < 8; j++) {
                if (crc & 0x8000) {
                    crc = (crc << 1) ^ 0x1021;
                } else {
                    crc = crc << 1;
                }
                crc &= 0xFFFF;
            }
        }
        return crc.toString(16).toUpperCase().padStart(4, '0');
    }

    static removeAccents(str) {
        return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    static generateTxId() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        for (let i = 0; i < 10; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }
}

// QR Code Generator (Canvas-based, no dependencies)
class QRCodeGenerator {
    static async generateToCanvas(text, canvas, size = 256) {
        // Use the QRCode library if available
        if (typeof QRCode !== 'undefined') {
            const container = canvas.parentElement;
            container.innerHTML = '';
            new QRCode(container, {
                text: text,
                width: size,
                height: size,
                colorDark: '#000000',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.M
            });
            return;
        }

        // Fallback: create a visual placeholder
        const ctx = canvas.getContext('2d');
        canvas.width = size;
        canvas.height = size;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = '#000000';
        ctx.font = '14px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('QR Code PIX', size / 2, size / 2 - 10);
        ctx.font = '11px Inter, sans-serif';
        ctx.fillStyle = '#666';
        ctx.fillText('Copie o código abaixo', size / 2, size / 2 + 15);
    }
}
