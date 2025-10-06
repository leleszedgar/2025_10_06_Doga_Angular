import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fo.component.html',
  styleUrl: './fo.component.css'
})
export class FoComponent {
  orszagok = [
    { name: '🇩🇪 Németország', capital: 'Berlin', pop: 83577140 },
    { name: '🇭🇺 Magyarország', capital: 'Budapest', pop: 9603634 },
    { name: '🇪🇸 Spanyolország', capital: 'Madrid', pop: 48592909 },
    { name: '🇫🇮 Finnország', capital: 'Helsinki', pop: 5608218 },
    { name: '🇷🇺 Oroszország', capital: 'Moszkva', pop: 146119928 }
  ];
}

